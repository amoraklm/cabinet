[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$Slug,

    [Parameter(Mandatory = $true)]
    [string]$Title,

    [Parameter(Mandatory = $true)]
    [string]$Description,

    [Parameter(Mandatory = $true)]
    [ValidatePattern('^\d{4}-\d{2}-\d{2}$')]
    [string]$DatePublished,

    [Parameter(Mandatory = $true)]
    [ValidatePattern('^\d{4}-\d{2}-\d{2}$')]
    [string]$DateModified,

    [Parameter(Mandatory = $true)]
    [string]$DateLabel,

    [switch]$Apply
)

$ErrorActionPreference = "Stop"

# --------------------------------------------------
# 1. Validate inputs
# --------------------------------------------------

if ($Slug -cnotmatch '^[a-z0-9]+(?:-[a-z0-9]+)*$') {
    throw "Slug must use lowercase English letters, numbers and hyphens only"
}

foreach ($value in @($Title, $Description, $DateLabel)) {
    if ([string]::IsNullOrWhiteSpace($value)) {
        throw "Title, Description and DateLabel cannot be empty"
    }

    if ($value -match '[\r\n]') {
        throw "Title, Description and DateLabel must each be a single line"
    }
}

$culture = [System.Globalization.CultureInfo]::InvariantCulture
$dateFormat = "yyyy-MM-dd"

$publishedDate = [datetime]::MinValue
$modifiedDate = [datetime]::MinValue

if (-not [datetime]::TryParseExact(
    $DatePublished,
    $dateFormat,
    $culture,
    [System.Globalization.DateTimeStyles]::None,
    [ref]$publishedDate
)) {
    throw "DatePublished must be a valid yyyy-MM-dd date"
}

if (-not [datetime]::TryParseExact(
    $DateModified,
    $dateFormat,
    $culture,
    [System.Globalization.DateTimeStyles]::None,
    [ref]$modifiedDate
)) {
    throw "DateModified must be a valid yyyy-MM-dd date"
}

if ($modifiedDate -lt $publishedDate) {
    throw "DateModified cannot be earlier than DatePublished"
}

# --------------------------------------------------
# 2. Resolve and verify website paths
# --------------------------------------------------

$repoRoot = [System.IO.Path]::GetFullPath(
    (Join-Path $PSScriptRoot "..")
)

$parentRoot = Split-Path $repoRoot -Parent

$previewFile = Join-Path $parentRoot "article-preview\$Slug\index.html"

$blogFile = Join-Path $repoRoot "blog\index.html"
$sitemapFile = Join-Path $repoRoot "sitemap.xml"
$llmsFile = Join-Path $repoRoot "llms.txt"

$articleDirectory = Join-Path $repoRoot "blog\$Slug"
$articleFile = Join-Path $articleDirectory "index.html"

foreach ($file in @(
    $previewFile,
    $blogFile,
    $sitemapFile,
    $llmsFile
)) {
    if (-not (Test-Path -LiteralPath $file -PathType Leaf)) {
        throw "Required file not found: $file"
    }
}

if (Test-Path -LiteralPath $articleDirectory) {
    throw "Article directory already exists. Nothing was overwritten."
}

# --------------------------------------------------
# 3. Verify generated article preview
# --------------------------------------------------

$previewHtml = Get-Content -LiteralPath $previewFile -Raw -Encoding UTF8

$articleUrl = "https://torkamancabinet.ir/blog/$Slug/"
$canonicalPattern = [regex]::Escape($articleUrl)

if ($previewHtml -notmatch $canonicalPattern) {
    throw "Preview canonical URL does not match the requested article URL"
}

if ($previewHtml -match '\{\{[A-Z_]+\}\}') {
    throw "Unresolved template placeholders exist in the preview"
}

$jsonMatch = [regex]::Match(
    $previewHtml,
    '<script type="application/ld\+json">(.*?)</script>',
    [System.Text.RegularExpressions.RegexOptions]::Singleline
)

if (-not $jsonMatch.Success) {
    throw "JSON-LD script was not found in the article preview"
}

try {
    $structuredData = ConvertFrom-Json $jsonMatch.Groups[1].Value
}
catch {
    throw "Article JSON-LD is invalid: $($_.Exception.Message)"
}

$blogPosts = @(
    $structuredData.'@graph' |
    Where-Object { $_.'@type' -eq "BlogPosting" }
)

if ($blogPosts.Count -ne 1) {
    throw "Exactly one BlogPosting schema must exist"
}

$blogPost = $blogPosts[0]

if (
    $blogPost.headline -ne $Title -or
    $blogPost.description -ne $Description -or
    $blogPost.datePublished -ne $DatePublished -or
    $blogPost.dateModified -ne $DateModified
) {
    throw "Preview metadata does not match the supplied publication details"
}

# --------------------------------------------------
# 4. Read and validate blog index
# --------------------------------------------------

$blogHtml = Get-Content $blogFile -Raw -Encoding UTF8

$insertionMarker = "</div></section></main><footer"

$markerCount = ([regex]::Matches(
    $blogHtml,
    [regex]::Escape($insertionMarker)
)).Count

if ($markerCount -ne 1) {
    throw "Blog insertion marker must exist exactly once"
}

if ($blogHtml.Contains("$Slug/")) {
    throw "Article slug already appears in the blog index"
}

$titleHtml = [System.Net.WebUtility]::HtmlEncode($Title)
$descriptionHtml = [System.Net.WebUtility]::HtmlEncode($Description)
$dateLabelHtml = [System.Net.WebUtility]::HtmlEncode($DateLabel)
$slugHtml = [System.Net.WebUtility]::HtmlEncode($Slug)

$card = '<article class="card article-card">' +
    '<span class="eyebrow">راهنمای کابینت</span>' +
    '<h2 style="font-size:1.3rem">' + $titleHtml + '</h2>' +
    '<p>' + $descriptionHtml + '</p>' +
    '<span class="article-meta">انتشار: ' + $dateLabelHtml + '</span>' +
    '<a class="text-link" href="' + $slugHtml +
    '/index.html">مطالعه مقاله</a></article>'

$newBlogHtml = $blogHtml.Replace(
    $insertionMarker,
    "$card$insertionMarker"
)

if ($newBlogHtml -eq $blogHtml) {
    throw "Blog index was not updated in memory"
}

# --------------------------------------------------
# 5. Validate and update sitemap in memory
# --------------------------------------------------

$xml = New-Object System.Xml.XmlDocument
$xml.PreserveWhitespace = $false
$xml.Load($sitemapFile)

$namespace = $xml.DocumentElement.NamespaceURI
$expectedNamespace = "http://www.sitemaps.org/schemas/sitemap/0.9"

if (
    $xml.DocumentElement.LocalName -ne "urlset" -or
    $namespace -ne $expectedNamespace
) {
    throw "Sitemap root or namespace is invalid"
}

$ns = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
$ns.AddNamespace("sm", $namespace)

$locations = $xml.SelectNodes(
    "/sm:urlset/sm:url/sm:loc",
    $ns
)

foreach ($location in $locations) {
    if ($location.InnerText -eq $articleUrl) {
        throw "Article URL already exists in sitemap"
    }
}

$urlNode = $xml.CreateElement("url", $namespace)

$locNode = $xml.CreateElement("loc", $namespace)
$locNode.InnerText = $articleUrl
[void]$urlNode.AppendChild($locNode)

$lastmodNode = $xml.CreateElement("lastmod", $namespace)
$lastmodNode.InnerText = $DateModified
[void]$urlNode.AppendChild($lastmodNode)

[void]$xml.DocumentElement.AppendChild($urlNode)

# --------------------------------------------------
# 6. Validate and update llms.txt in memory
# --------------------------------------------------

$llmsText = Get-Content $llmsFile -Raw -Encoding UTF8

if ($llmsText.Contains($articleUrl)) {
    throw "Article URL already exists in llms.txt"
}

$startMarker = "<!-- ARTICLES:START -->"
$endMarker = "<!-- ARTICLES:END -->"
$importantNotes = "## Important notes"

$startCount = ([regex]::Matches(
    $llmsText,
    [regex]::Escape($startMarker)
)).Count

$endCount = ([regex]::Matches(
    $llmsText,
    [regex]::Escape($endMarker)
)).Count

if ($startCount -ne $endCount -or $startCount -gt 1) {
    throw "Articles markers are incomplete or duplicated"
}

$markdownTitle = $Title.Replace("\", "\\").Replace("[", "\[").Replace("]", "\]")
$articleEntry = "- [$markdownTitle]($articleUrl)`n  $Description"

if ($startCount -eq 1) {
    $startIndex = $llmsText.IndexOf($startMarker)
    $endIndex = $llmsText.IndexOf($endMarker)

    if ($endIndex -le ($startIndex + $startMarker.Length)) {
        throw "Articles markers are in the wrong order"
    }

    $beforeEnd = $llmsText.Substring(0, $endIndex).TrimEnd("`r", "`n")
    $afterEnd = $llmsText.Substring($endIndex)

    $newLlmsText = $beforeEnd + "`r`n" +
        $articleEntry + "`r`n" + $afterEnd
}
else {
    $importantCount = ([regex]::Matches(
        $llmsText,
        [regex]::Escape($importantNotes)
    )).Count

    if ($importantCount -ne 1) {
        throw "Important notes heading must exist exactly once"
    }

    $articlesSection = "## Articles`r`n" +
        "$startMarker`r`n" +
        "$articleEntry`r`n" +
        "$endMarker`r`n`r`n"

    $newLlmsText = $llmsText.Replace(
        $importantNotes,
        "$articlesSection$importantNotes"
    )
}

# --------------------------------------------------
# 7. Final in-memory checks
# --------------------------------------------------

if (
    ([regex]::Matches(
        $newBlogHtml,
        'class="card article-card"'
    )).Count -ne (
        ([regex]::Matches(
            $blogHtml,
            'class="card article-card"'
        )).Count + 1
    )
) {
    throw "Unexpected blog card count after update"
}

$xmlCheck = New-Object System.Xml.XmlDocument
$xmlCheck.LoadXml($xml.OuterXml)

if (-not $newLlmsText.Contains($articleUrl)) {
    throw "Article entry is missing from updated llms.txt"
}

Write-Host ""
Write-Host "Publication preflight passed" -ForegroundColor Green
Write-Host "Title: $Title"
Write-Host "Slug: $Slug"
Write-Host "URL: $articleUrl"
Write-Host "Published: $DatePublished"
Write-Host "Modified: $DateModified"
Write-Host "Sitemap lastmod: $DateModified"

if (-not $Apply) {
    Write-Host ""
    Write-Host "DRY RUN: No website files were changed." -ForegroundColor Yellow
    Write-Host "Use -Apply only after reviewing this result."
    return
}

# --------------------------------------------------
# 8. Create external backups
# --------------------------------------------------

$backupParent = Join-Path $parentRoot "article-publish-backups"
$backupStamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backupRoot = Join-Path $backupParent $backupStamp

if (Test-Path $backupRoot) {
    throw "Backup destination already exists: $backupRoot"
}

New-Item -ItemType Directory -Path $backupRoot -Force |
    Out-Null

$blogBackup = Join-Path $backupRoot "blog-index.html"
$sitemapBackup = Join-Path $backupRoot "sitemap.xml"
$llmsBackup = Join-Path $backupRoot "llms.txt"

Copy-Item $blogFile $blogBackup
Copy-Item $sitemapFile $sitemapBackup
Copy-Item $llmsFile $llmsBackup

$manifest = [PSCustomObject]@{
    Slug = $Slug
    Title = $Title
    Url = $articleUrl
    DatePublished = $DatePublished
    DateModified = $DateModified
    CreatedAt = (Get-Date).ToString("o")
    BlogBackup = "blog-index.html"
    SitemapBackup = "sitemap.xml"
    LlmsBackup = "llms.txt"
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

[System.IO.File]::WriteAllText(
    (Join-Path $backupRoot "manifest.json"),
    ($manifest | ConvertTo-Json -Depth 5),
    $utf8NoBom
)

# --------------------------------------------------
# 9. Stage and apply changes with rollback
# --------------------------------------------------

$token = [guid]::NewGuid().ToString("N")

$blogTemp = "$blogFile.publish-$token.tmp"
$sitemapTemp = "$sitemapFile.publish-$token.tmp"
$llmsTemp = "$llmsFile.publish-$token.tmp"
$articleTemp = Join-Path $articleDirectory "index.html.publish-$token.tmp"

$articleDirectoryCreated = $false
$backupReady = $true

try {
    [System.IO.File]::WriteAllText(
        $blogTemp,
        $newBlogHtml,
        $utf8NoBom
    )

    $xmlSettings = New-Object System.Xml.XmlWriterSettings
    $xmlSettings.Encoding = $utf8NoBom
    $xmlSettings.Indent = $true
    $xmlSettings.IndentChars = "  "
    $xmlSettings.NewLineChars = "`n"
    $xmlSettings.NewLineHandling = [System.Xml.NewLineHandling]::Replace
    $xmlSettings.OmitXmlDeclaration = $false

    $xmlWriter = [System.Xml.XmlWriter]::Create(
        $sitemapTemp,
        $xmlSettings
    )

    try {
        $xml.Save($xmlWriter)
    }
    finally {
        $xmlWriter.Dispose()
    }

    $stagedXml = New-Object System.Xml.XmlDocument
    $stagedXml.Load($sitemapTemp)

    $stagedNs = New-Object System.Xml.XmlNamespaceManager(
        $stagedXml.NameTable
    )
    $stagedNs.AddNamespace("sm", $expectedNamespace)

    $stagedEntry = $stagedXml.SelectSingleNode(
        "/sm:urlset/sm:url/sm:loc[text()='$articleUrl']/..",
        $stagedNs
    )

    if (-not $stagedEntry) {
        throw "Staged sitemap does not contain the new article"
    }

    $stagedBytes = [System.IO.File]::ReadAllBytes($sitemapTemp)

    if (
        $stagedBytes.Length -ge 3 -and
        $stagedBytes[0] -eq 239 -and
        $stagedBytes[1] -eq 187 -and
        $stagedBytes[2] -eq 191
    ) {
        throw "Staged sitemap unexpectedly contains a UTF-8 BOM"
    }

    [System.IO.File]::WriteAllText(
        $llmsTemp,
        $newLlmsText,
        $utf8NoBom
    )

    New-Item -ItemType Directory -Path $articleDirectory |
        Out-Null

    $articleDirectoryCreated = $true

    [System.IO.File]::WriteAllText(
        $articleTemp,
        $previewHtml,
        $utf8NoBom
    )

    Move-Item -LiteralPath $blogTemp -Destination $blogFile -Force
    Move-Item -LiteralPath $sitemapTemp -Destination $sitemapFile -Force
    Move-Item -LiteralPath $llmsTemp -Destination $llmsFile -Force
    Move-Item -LiteralPath $articleTemp -Destination $articleFile -Force

    # Verify the files after writing
    if (-not (Test-Path $articleFile -PathType Leaf)) {
        throw "Published article file was not created"
    }

    $verifyBlog = Get-Content $blogFile -Raw -Encoding UTF8
    $verifyLlms = Get-Content $llmsFile -Raw -Encoding UTF8

    if (
        -not $verifyBlog.Contains("$Slug/index.html") -or
        -not $verifyLlms.Contains($articleUrl)
    ) {
        throw "Post-publication verification failed"
    }

    $verifyXml = New-Object System.Xml.XmlDocument
    $verifyXml.Load($sitemapFile)

    $verifyNs = New-Object System.Xml.XmlNamespaceManager(
        $verifyXml.NameTable
    )
    $verifyNs.AddNamespace("sm", $expectedNamespace)

    $verifyUrl = $verifyXml.SelectSingleNode(
        "/sm:urlset/sm:url/sm:loc[text()='$articleUrl']/..",
        $verifyNs
    )

    if (-not $verifyUrl) {
        throw "Published article URL was not found in sitemap"
    }
}
catch {
    $failureMessage = $_.Exception.Message
    $rollbackErrors = @()

    if ($backupReady) {
        try {
            Copy-Item $blogBackup $blogFile -Force
        }
        catch {
            $rollbackErrors += "Blog rollback failed: $($_.Exception.Message)"
        }

        try {
            Copy-Item $sitemapBackup $sitemapFile -Force
        }
        catch {
            $rollbackErrors += "Sitemap rollback failed: $($_.Exception.Message)"
        }

        try {
            Copy-Item $llmsBackup $llmsFile -Force
        }
        catch {
            $rollbackErrors += "llms.txt rollback failed: $($_.Exception.Message)"
        }
    }

    if ($articleDirectoryCreated -and (Test-Path $articleDirectory)) {
        try {
            Remove-Item $articleDirectory -Recurse -Force
        }
        catch {
            $rollbackErrors += "Article directory cleanup failed: $($_.Exception.Message)"
        }
    }

    foreach ($tempFile in @(
        $blogTemp,
        $sitemapTemp,
        $llmsTemp,
        $articleTemp
    )) {
        if (Test-Path $tempFile) {
            Remove-Item $tempFile -Force -ErrorAction SilentlyContinue
        }
    }

    if ($rollbackErrors.Count -gt 0) {
        throw "Publication failed: $failureMessage. Rollback issues: $($rollbackErrors -join '; '). Backups: $backupRoot"
    }

    throw "Publication failed. Original files were restored. Error: $failureMessage. Backups: $backupRoot"
}
finally {
    foreach ($tempFile in @(
        $blogTemp,
        $sitemapTemp,
        $llmsTemp,
        $articleTemp
    )) {
        if (Test-Path $tempFile) {
            Remove-Item $tempFile -Force -ErrorAction SilentlyContinue
        }
    }
}

Write-Host ""
Write-Host "ARTICLE PUBLISHED SUCCESSFULLY" -ForegroundColor Green
Write-Host "URL: $articleUrl"
Write-Host "Article: $articleFile"
Write-Host "Backup: $backupRoot"
Write-Host "Git commit and push were not performed."
