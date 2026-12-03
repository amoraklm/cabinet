import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/vazirmatn/index.css";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileCallBar } from "@/components/layout/mobile-call-bar";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const defaultTitle = `${site.name} | ساخت کابینت آشپزخانه، MDF، فلزی و کمد دیواری در قم`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "کابینت",
    "کابینت‌سازی",
    "قیمت کابینت",
    "کابینت MDF",
    "ساخت کابینت آشپزخانه",
    "کابینت کلاسیک",
    "کابینت نئوکلاسیک",
    "کمد دیواری",
    "کابینت فلزی",
    "نصب کابینت",
    "تعمیر کابینت",
    "سفارش کابینت",
    "ساخت کابینت",
    "کابینت‌سازی در قم",
  ],
  authors: [{ name: site.owner }],
  creator: site.owner,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    images: [
      {
        url: "/images/hero-kitchen.jpg",
        width: 2000,
        height: 1333,
        alt: "آشپزخانهٔ مدرن با کابینت‌های گردویی — کابینت‌سازی ترکمن",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: ["/images/hero-kitchen.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "home improvement",
};

export const viewport: Viewport = {
  themeColor: "#f5f1e8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": `${site.url}/#business`,
      name: site.name,
      url: site.url,
      image: `${site.url}/images/hero-kitchen.jpg`,
      description: site.description,
      telephone: site.phone.tel,
      founder: {
        "@type": "Person",
        name: site.owner,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.line,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      areaServed: {
        "@type": "State",
        name: site.areaServed,
      },
      knowsAbout: [
        "ساخت کابینت آشپزخانه",
        "کابینت MDF",
        "کابینت فلزی",
        "کمد دیواری",
        "کابینت کلاسیک",
        "کابینت نئوکلاسیک",
        "کابینت مدرن",
        "نصب کابینت",
      ],
      makesOffer: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: `${site.url}/services/${service.slug}`,
        },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "fa-IR",
      publisher: { "@id": `${site.url}/#business` },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen antialiased">
        <a href="#main-content" className="skip-link">
          رفتن به محتوای اصلی
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <div className="h-[4.1rem] lg:hidden" aria-hidden="true" />
        <MobileCallBar />
        <script
          type="application/ld+json"
          // داده‌های ساختاریافته فقط شامل اطلاعات واقعی کسب‌وکار است.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
