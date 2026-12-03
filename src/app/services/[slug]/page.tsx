import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/sections/page-hero";
import { Icon } from "@/components/ui/icons";
import { ImageGallery } from "@/components/ui/image-gallery";
import { getService, services } from "@/lib/services";
import { site, whatsappUrl } from "@/lib/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: "خدمت پیدا نشد" };
  }

  return {
    title: { absolute: service.seoTitle },
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `/services/${service.slug}`,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url: `${site.url}/services/${service.slug}`,
    areaServed: { "@type": "State", name: site.areaServed },
    provider: { "@id": `${site.url}/#business` },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "PriceSpecification",
        description: "برآورد اختصاصی پس از بازدید و اندازه‌گیری انجام می‌شود.",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "خانه", item: site.url },
      { "@type": "ListItem", position: 2, name: "خدمات", item: `${site.url}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: `${site.url}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <PageHero
        eyebrow={`خدمات / ${service.tagline}`}
        title={service.name}
        description={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
        crumbs={[{ label: "خدمات", href: "/services" }, { label: service.shortName }]}
        facts={[
          { label: "سبک‌های قابل اجرا", value: service.styles.join("، ") },
          { label: "متریال", value: service.materials.slice(0, 2).join("، ") },
          { label: "محدودهٔ اجرا", value: "استان قم" },
        ]}
      >
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Link href="/contact#consultation" className="btn btn-primary">
            درخواست مشاوره و بازدید
            <Icon name="arrowLeft" size={16} className="icon-nudge" />
          </Link>
          <a href={`tel:${site.phone.tel}`} className="btn btn-outline">
            <Icon name="phone" size={16} className="text-bronze" />
            <span className="num">{site.phone.display}</span>
          </a>
        </div>
      </PageHero>

      <section className="section-y bg-ivory">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="prose-fa">
              {service.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-line pt-7">
              <h2 className="text-[1.15rem] font-bold text-ink">در این خدمت چه چیزی اجرا می‌شود؟</h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 border border-line bg-paper p-3 text-[0.8rem] leading-6 text-ink-2"
                  >
                    <Icon name="check" size={14} className="mt-1 shrink-0 text-bronze" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {service.details.map((detail, index) => (
                <div key={detail.title} className="border-t border-line-dark pt-4">
                  <span className="num text-[0.68rem] text-bronze">۰{index + 1}</span>
                  <h3 className="mt-1.5 text-[0.9rem] font-semibold leading-6 text-ink">{detail.title}</h3>
                  <p className="mt-1.5 text-[0.78rem] leading-7 text-ink-2">{detail.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <div className="mb-3 flex items-center justify-between gap-4">
                <h2 className="text-[1.15rem] font-bold text-ink">نمونه‌های بصری</h2>
                <span className="text-[0.68rem] text-muted">برای بزرگ‌نمایی روی تصویر بزنید</span>
              </div>
              <ImageGallery items={service.gallery} columns={service.gallery.length === 2 ? 2 : 3} />
            </div>

            <div className="mt-9 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <h2 className="flex items-center gap-2 text-[0.9rem] font-bold text-ink">
                  <Icon name="diamond" size={13} className="text-bronze" />
                  سبک‌های قابل اجرا
                </h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {service.styles.map((style) => (
                    <span key={style} className="tag">
                      {style}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="flex items-center gap-2 text-[0.9rem] font-bold text-ink">
                  <Icon name="layers" size={15} className="text-bronze" />
                  متریال مرتبط
                </h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {service.materials.map((material) => (
                    <span key={material} className="tag">
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-[1.05rem] font-bold text-ink">کاربردهای رایج این خدمت</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {service.applications.map((application) => (
                  <li key={application} className="flex items-start gap-2 text-[0.8rem] leading-7 text-ink-2">
                    <Icon name="arrowLeft" size={13} className="mt-1.5 shrink-0 text-bronze" />
                    {application}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-start gap-2.5 border border-line bg-paper p-4 text-[0.74rem] leading-7 text-muted">
              <Icon name="diamond" size={11} className="mt-2 shrink-0 text-bronze" />
              تصاویر این صفحه مرجع سبک و متریال هستند و پروژهٔ اجراشدهٔ واقعی را نشان نمی‌دهند. برای دیدن
              کارهای اجراشده، درخواست بازدید حضوری بدهید.
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="border border-line-dark bg-paper p-5">
                <p className="text-[0.68rem] font-semibold text-bronze">درخواست {service.shortName}</p>
                <h2 className="mt-2 text-[1.1rem] font-bold leading-7 text-ink">
                  برای برآورد اولیه، فضا را با هم ببینیم
                </h2>
                <p className="mt-2 text-[0.8rem] leading-7 text-ink-2">
                  بازدید و اندازه‌گیری در قم انجام می‌شود. برای هماهنگی زمان، همین حالا تماس بگیرید.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a href={`tel:${site.phone.tel}`} className="btn btn-primary">
                    <Icon name="phone" size={16} />
                    <span className="num">{site.phone.display}</span>
                  </a>
                  <Link href="/contact#consultation" className="btn btn-outline">
                    ثبت درخواست مشاوره
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <Icon name="whatsapp" size={16} className="text-bronze" />
                    گفت‌وگو در واتساپ
                  </a>
                </div>
                <ul className="mt-5 grid gap-2.5 border-t border-line pt-4">
                  {["اندازه‌گیری دقیق در محل", "نقشه و برآورد شفاف", "ساخت در کارگاه", "نصب و تنظیم نهایی"].map(
                    (item) => (
                      <li key={item} className="flex items-center gap-2 text-[0.76rem] text-ink-2">
                        <Icon name="check" size={13} className="shrink-0 text-bronze" />
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </div>

              <div className="mt-4 border border-line bg-ivory p-5">
                <h2 className="text-[0.88rem] font-bold text-ink">خدمات مرتبط</h2>
                <ul className="mt-3">
                  {related.map((item) => (
                    <li key={item.slug} className="border-b border-line last:border-b-0">
                      <Link
                        href={`/services/${item.slug}`}
                        className="group flex items-center justify-between gap-3 py-2.5 text-[0.8rem] text-ink-2 transition-colors hover:text-walnut"
                      >
                        <span className="flex items-center gap-2">
                          <Icon name={item.icon} size={15} className="text-bronze" />
                          {item.shortName}
                        </span>
                        <Icon name="arrowLeft" size={13} className="text-line-dark group-hover:text-bronze" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection
        index="۰۴"
        title={`پرسش‌های متداول دربارهٔ ${service.shortName}`}
      />
      <CtaBand title={`برای ${service.shortName}، از یک مشاوره شروع کنید.`} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, breadcrumbSchema]) }}
      />
    </>
  );
}
