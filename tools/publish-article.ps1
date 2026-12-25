[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$Title,

    [Parameter(Mandatory = $true)]
    [string]$Slug,

    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$Description,

    [Parameter(Mandatory = $true)]
    [string]$ContentFile,

    [Parameter(Mandatory = $true)]
    [string]$DatePublished,

    [Parameter(Mandatory = $true)]
    [string]$DateModified,

    [string]$OutputDirectory = "..\article-preview"
)

$ErrorActionPreference = "Stop"

# Repository paths
$repoRoot = Split-Path -Parent $PSScriptRoot
$templatePath = Join-Path $PSScriptRoot "templates\article-template.html"
$draftRoot = [System.IO.Path]::GetFullPath(
    (Join-Path $PSScriptRoot "drafts")
) + [System.IO.Path]::DirectorySeparatorChar

# Validate slug
if ($Slug -cnotmatch '^[a-z0-9]+(?:-[a-z0-9]+)*$') {
    throw "Slug must contain lowercase English letters, numbers and hyphens only"
}

# Validate dates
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
    throw "DatePublished must use yyyy-MM-dd format"
}

if (-not [datetime]::TryParseExact(
    $DateModified,
    $dateFormat,
    $culture,
    [System.Globalization.DateTimeStyles]::None,
    [ref]$modifiedDate
)) {
    throw "DateModified must use yyyy-MM-dd format"
}

if ($modifiedDate -lt $publishedDate) {
    throw "DateModified cannot be earlier than DatePublished"
}

# Validate required files
if (-not (Test-Path -LiteralPath $templatePath -PathType Leaf)) {
    throw "Article template was not found"
}

if (-not (Test-Path -LiteralPath $ContentFile -PathType Leaf)) {
    throw "Content file was not found"
}

$contentPath = [System.IO.Path]::GetFullPath(
    (Resolve-Path -LiteralPath $ContentFile).Path
)

if (-not $contentPath.StartsWith(
    $draftRoot,
    [System.StringComparison]::OrdinalIgnoreCase
)) {
    throw "ContentFile must be inside tools\drafts"
}

# Read source files
$template = Get-Content -LiteralPath $templatePath -Raw -Encoding UTF8
$content = Get-Content -LiteralPath $contentPath -Raw -Encoding UTF8

if ([string]::IsNullOrWhiteSpace($content)) {
    throw "Article content is empty"
}

# Check expected placeholders
$expected = @{
    "{{TITLE}}" = 4
    "{{DESCRIPTION}}" = 3
    "{{SLUG}}" = 4
    "{{TITLE_JSON}}" = 1
    "{{DESCRIPTION_JSON}}" = 1
    "{{DATE_PUBLISHED}}" = 1
    "{{DATE_MODIFIED}}" = 1
    "{{CONTENT}}" = 1
}

foreach ($key in $expected.Keys) {
    $count = [regex]::Matches(
        $template,
        [regex]::Escape($key)
    ).Count

    if ($count -ne $expected[$key]) {
        throw "Unexpected placeholder count for $key. Found: $count"
    }
}

# Prepare safe values
$titleHtml = [System.Net.WebUtility]::HtmlEncode($Title)
$descriptionHtml = [System.Net.WebUtility]::HtmlEncode($Description)

$titleJson = ConvertTo-Json -InputObject $Title -Compress
$descriptionJson = ConvertTo-Json -InputObject $Description -Compress

# Replace placeholders
$output = $template.Replace("{{TITLE_JSON}}", $titleJson)
$output = $output.Replace("{{DESCRIPTION_JSON}}", $descriptionJson)
$output = $output.Replace("{{TITLE}}", $titleHtml)
$output = $output.Replace("{{DESCRIPTION}}", $descriptionHtml)
$output = $output.Replace("{{SLUG}}", $Slug)
$output = $output.Replace("{{DATE_PUBLISHED}}", $DatePublished)
$output = $output.Replace("{{DATE_MODIFIED}}", $DateModified)
$output = $output.Replace("{{CONTENT}}", $content)

# Ensure no unresolved placeholders remain
if ($output -match '\{\{[A-Z_]+\}\}') {
    throw "Unresolved placeholders remain in generated HTML"
}

# Validate JSON-LD
$jsonMatch = [regex]::Match(
    $output,
    '<script type="application/ld\+json">(.*?)</script>',
    [System.Text.RegularExpressions.RegexOptions]::Singleline
)

if (-not $jsonMatch.Success) {
    throw "JSON-LD script was not found"
}

try {
    $structuredData = ConvertFrom-Json $jsonMatch.Groups[1].Value
}
catch {
    throw "Generated JSON-LD is invalid: $($_.Exception.Message)"
}

$blogPosting = $structuredData.'@graph' |
    Where-Object { $_.'@type' -eq "BlogPosting" }

if (-not $blogPosting) {
    throw "BlogPosting schema was not found"
}

# Prepare output path outside the website
$outputRoot = [System.IO.Path]::GetFullPath(
    (Join-Path $repoRoot $OutputDirectory)
)

$outputPath = Join-Path $outputRoot "$Slug\index.html"

if (Test-Path -LiteralPath $outputPath) {
    throw "Output already exists. Nothing was overwritten: $outputPath"
}

# Write only after all validations pass
$outputFolder = Split-Path -Parent $outputPath
New-Item -ItemType Directory -Force -Path $outputFolder | Out-Null

Set-Content `
    -LiteralPath $outputPath `
    -Value $output `
    -Encoding UTF8

Write-Host ""
Write-Host "Article preview generated successfully" -ForegroundColor Green
Write-Host "Output: $outputPath"
Write-Host "Title: $Title"
Write-Host "Slug: $Slug"
Write-Host "Published: $DatePublished"
Write-Host "Modified: $DateModified"
Write-Host ""
Write-Host "Website files were not modified."
