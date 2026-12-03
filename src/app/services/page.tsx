import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/sections/page-hero";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/services";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "خدمات کابینت‌سازی در قم — کابینت آشپزخانه، MDF، فلزی و کمد دیواری",
  },
  description:
    "خدمات کابینت‌سازی ترکمن در قم: طراحی و ساخت کابینت آشپزخانه، کابینت MDF، کابینت فلزی، کمد دیواری، میز و تجهیزات دکوراتیو و نصب و تعمیر کابینت. مشاوره: ۰۹۱۲۵۵۱۹۲۵۴",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "خدمات کابینت‌سازی ترکمن در قم",
    description:
      "شش گروه خدمات تخصصی کابینت در قم؛ از اندازه‌گیری و نقشه تا ساخت و نصب.",
    url: "/services",
    images: ["/images/kitchen-wood-dark.jpg"],
  },
};

const serviceNumbers = ["۰۱", "۰۲", "۰۳", "۰۴", "۰۵", "۰۶"];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="خدمات"
        title="کابینت اختصاصی، برای هر فضا و هر سبک"
        description="از آشپزخانهٔ یک خانهٔ نوساز تا بازسازی کابینت قدیمی و ساخت کمد دیواری؛ هر خدمت مسیر اجرایی مشخصی دارد. در ادامه، دامنهٔ کار، متریال و سبک‌های قابل اجرا برای هر بخش آمده است."
        image="/images/kitchen-wood-dark.jpg"
        imageAlt="آشپزخانهٔ مدرن با کابینت گردویی و جزیرهٔ مرکزی"
        crumbs={[{ label: "خدمات" }]}
        facts={[
          { label: "گروه خدمات", value: "۶ بخش تخصصی" },
          { label: "تجربه", value: site.experience },
          { label: "اجرا در", value: "استان قم" },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {services.map((service) => (
            <a key={service.slug} href={`#${service.slug}`} className="chip">
              {service.shortName}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="bg-ivory">
        <div className="container-page pt-12">
          <div className="grid gap-6 border-b border-line pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                index="۰۱"
                eyebrow="فهرست خدمات"
                title="آنچه می‌توانیم برای خانهٔ شما انجام دهیم"
                description="برای دیدن نقشهٔ کار، اجزا و شرایط هر خدمت، وارد صفحهٔ اختصاصی آن شوید."
              />
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 border border-line bg-paper p-3.5 text-[0.76rem] text-ink-2">
                <Icon name="pin" size={15} className="text-bronze" />
                مراجعهٔ حضوری:
                <span className="text-ink">{site.address.line}</span>
              </div>
            </div>
          </div>

          <div>
            {services.map((service, index) => {
              const reversed = index % 2 === 1;
              return (
                <Reveal
                  key={service.slug}
                  as="section"
                  className="scroll-mt-28 border-b border-line py-10 lg:py-14"
                >
                  <div id={service.slug} className="grid gap-7 lg:grid-cols-12 lg:gap-12">
                    <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                      <Link href={`/services/${service.slug}`} className="group block">
                        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 48vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                          <span className="absolute top-3 right-3 border border-ivory/25 bg-ink/55 px-2 py-0.5 text-[0.62rem] text-ivory backdrop-blur-sm">
                            نمای مرجع
                          </span>
                          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-ivory/92 px-2.5 py-1 text-[0.66rem] font-medium text-ink">
                            <Icon name="expand" size={12} />
                            گالری خدمت
                          </span>
                        </div>
                      </Link>
                    </div>

                    <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                      <div className="flex items-center gap-3">
                        <span className="num flex h-8 w-8 items-center justify-center border border-line-dark text-[0.7rem] text-bronze">
                          {serviceNumbers[index]}
                        </span>
                        <span className="eyebrow">{service.tagline}</span>
                      </div>

                      <h2 className="mt-4 text-[1.45rem] font-bold leading-snug text-ink sm:text-[1.6rem]">
                        <Link href={`/services/${service.slug}`} className="transition-colors hover:text-walnut">
                          {service.name}
                        </Link>
                      </h2>
                      <p className="mt-3 text-[0.9rem] leading-8 text-ink-2">{service.summary}</p>

                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {service.scope.slice(0, 4).map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[0.78rem] leading-6 text-ink-2">
                            <Icon name="check" size={13} className="mt-1 shrink-0 text-bronze" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {service.styles.map((style) => (
                          <span key={style} className="tag">
                            {style}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                        <Link href={`/services/${service.slug}`} className="btn btn-primary btn-sm">
                          جزئیات و شرایط اجرا
                          <Icon name="arrowLeft" size={14} className="icon-nudge" />
                        </Link>
                        <Link href="/contact#consultation" className="btn btn-outline btn-sm">
                          مشاورهٔ این خدمت
                        </Link>
                        <a
                          href={`tel:${site.phone.tel}`}
                          className="inline-flex items-center gap-2 text-[0.74rem] text-ink-2 transition-colors hover:text-walnut"
                        >
                          <Icon name="phone" size={14} className="text-bronze" />
                          <span className="num">{site.phone.display}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line bg-paper">
        <div className="container-page">
          <SectionHeading
            index="۰۲"
            eyebrow="روند اجرا"
            title="هر سفارش، چهار ایستگاه ثابت"
            description="این روند برای همهٔ خدمات یکسان است تا مرحلهٔ بعدی همیشه مشخص باشد."
          />
          <ol className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "تماس و هماهنگی بازدید", text: "بررسی اولیهٔ فضا و نیاز؛ تعیین زمان اندازه‌گیری." },
              { title: "نقشه و برآورد", text: "پیشنهاد سبک و متریال و ارائهٔ برآورد بر اساس نقشه." },
              { title: "ساخت در کارگاه", text: "برش، لبه‌چسبانی، مونتاژ و کنترل کیفیت قطعه‌ها." },
              { title: "نصب و تحویل", text: "اجرای مرحله‌ای در محل، تنظیم نهایی و توضیح نگهداری." },
            ].map((step, index) => (
              <li key={step.title} className="border-t border-line-dark pt-4">
                <span className="num text-[0.7rem] text-bronze">۰{index + 1}</span>
                <h3 className="mt-2 text-[0.95rem] font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-[0.8rem] leading-7 text-ink-2">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 border border-line bg-ivory p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-[0.78rem] leading-6 text-ink-2">
              <Icon name="whatsapp" size={16} className="mt-1 shrink-0 text-bronze" />
              برای ارسال تصویر فضا و دریافت راهنمایی اولیه، می‌توانید در واتساپ پیام بدهید.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm shrink-0">
              شروع گفت‌وگو
              <Icon name="arrowLeft" size={14} />
            </a>
          </div>
        </div>
      </section>

      <FaqSection index="۰۳" title="پرسش‌های متداول خدمات" description="پاسخ‌های کوتاه دربارهٔ روند، متریال و محدودهٔ خدمات." />
      <CtaBand />
    </>
  );
}
