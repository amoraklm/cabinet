import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/home/home-hero";
import { FeaturedWork } from "@/components/home/featured-work";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { StyleExplorer } from "@/components/ui/style-explorer";
import { services } from "@/lib/services";
import { advantages, designStyles, faqs, materials, processSteps, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "کابینت‌سازی ترکمن | ساخت کابینت آشپزخانه، MDF و کمد دیواری در قم",
  },
  description:
    "کابینت‌سازی ترکمن در قم با بیش از ۳۰ سال تجربه: طراحی و ساخت کابینت آشپزخانه، کابینت MDF و فلزی، کمد دیواری و میز دکوراتیو در سبک مدرن، کلاسیک و نئوکلاسیک. مشاوره: ۰۹۱۲۵۵۱۹۲۵۴",
  alternates: { canonical: "/" },
};

const persianIndex = (value: number) => String(value).padStart(2, "0").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* ۰۲ — Brand introduction */}
      <section className="section-y border-b border-line bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              index="۰۲"
              eyebrow="دربارهٔ کارگاه"
              title="سه دهه تجربه، در خدمت جزئیات کوچک"
            />
            <div className="mt-5 space-y-4 text-[0.92rem] leading-8 text-ink-2">
              <p>
                کابینت‌سازی ترکمن با نام <strong className="font-semibold text-ink">مهدی ترکمن</strong> شناخته
                می‌شود؛ کارگاهی در قم که بیش از سه دهه در ساخت کابینت و اجرای دکوراسیون داخلی فعال است. تجربهٔ
                این سال‌ها یعنی شناخت رفتار متریال، اتصالاتی که دوام می‌آورند و جزئیاتی که در سال پنجم هم
                درست کار می‌کنند.
              </p>
              <p>
                رویکرد ما ساده است: پیش از هر برش، فضا را اندازه می‌گیریم و پیش از هر پیشنهاد، نیاز واقعی
                خانه را می‌فهمیم. سبک و متریال باید با سبک زندگی و بودجهٔ شما بخواند، نه با سلیقهٔ کارگاه.
              </p>
            </div>

            <ul className="mt-6 grid gap-2.5 border-t border-line pt-5 sm:grid-cols-3">
              {["نظارت مستقیم بر اجرا", "انتخاب متریال با مشتری", "تحویل مرحله‌به‌مرحله"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.76rem] leading-6 text-ink-2">
                  <Icon name="check" size={14} className="mt-1 shrink-0 text-bronze" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[0.92rem] font-bold text-ink">مهدی ترکمن</p>
                <p className="mt-0.5 text-[0.7rem] text-muted">کابینت‌ساز — قم</p>
              </div>
              <Link href="/about" className="arrow-link">
                بیشتر دربارهٔ کارگاه
                <Icon name="arrowLeft" size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <figure className="col-span-2">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image
                    src="/images/workshop-sander.jpg"
                    alt="پرداخت و سمباده‌زنی قطعهٔ چوبی در کارگاه کابینت‌سازی"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-3 right-3 border border-ivory/25 bg-ink/55 px-2.5 py-1 text-[0.64rem] text-ivory backdrop-blur-sm">
                    کارگاه — پایان‌کار سطح
                  </figcaption>
                </div>
              </figure>
              <figure>
                <div className="relative aspect-square overflow-hidden bg-sand">
                  <Image
                    src="/images/detail-wood.jpg"
                    alt="جزئیات بافت سطح چوب طبیعی"
                    fill
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-[0.64rem] text-muted">جزئیات متریال</figcaption>
              </figure>
              <div className="flex flex-col justify-between border border-line bg-ivory p-4">
                <Icon name="compass" size={24} className="text-bronze" />
                <div>
                  <p className="text-[0.7rem] font-semibold text-bronze">فلسفهٔ کاری</p>
                  <p className="mt-1.5 text-[0.82rem] leading-7 text-ink">
                    کیفیت کابینت در استفادهٔ روزمره سنجیده می‌شود، نه فقط در عکس.
                  </p>
                </div>
                <p className="mt-3 border-t border-line pt-2 text-[0.64rem] text-muted">بیش از ۳۰ سال تجربه</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ۰۳ — Services index */}
      <section className="section-y bg-ivory" id="services">
        <div className="container-page">
          <SectionHeading
            index="۰۳"
            eyebrow="خدمات تخصصی"
            title="از اندازه‌گیری تا آخرین پیچ نصب"
            description="هر خدمت یک مسیر مشخص دارد: بازدید و اندازه‌گیری، نقشه، ساخت در کارگاه و نصب. برای دیدن جزئیات هر بخش، وارد صفحهٔ همان خدمت شوید."
            action={{ label: "بررسی همهٔ خدمات", href: "/services" }}
          />

          <div className="mt-8 border-t border-line">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-3.5 border-b border-line py-4 transition-colors hover:bg-cream/50 sm:grid-cols-[auto_auto_1fr_auto] sm:gap-5 sm:py-5 xl:grid-cols-[auto_auto_1fr_auto_auto]"
              >
                <span className="num w-5 text-[0.68rem] text-bronze">{persianIndex(index + 1)}</span>

                <span className="relative block h-14 w-20 shrink-0 overflow-hidden bg-sand sm:h-16 sm:w-24">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="120px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </span>

                <span className="min-w-0">
                  <span className="flex items-center gap-2">
                    <Icon name={service.icon} size={16} className="shrink-0 text-bronze" />
                    <span className="truncate text-[0.92rem] font-semibold text-ink transition-colors group-hover:text-walnut sm:text-[1rem]">
                      {service.name}
                    </span>
                  </span>
                  <span className="mt-1 block truncate text-[0.72rem] text-muted sm:text-[0.78rem]">
                    {service.tagline}
                  </span>
                </span>

                <span className="hidden max-w-[16rem] text-[0.72rem] leading-6 text-muted xl:block">
                  {service.summary}
                </span>

                <span className="inline-flex h-9 w-9 items-center justify-center border border-line-dark text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
                  <Icon name="arrowLeft" size={15} />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-5 flex items-start gap-2 text-[0.74rem] leading-6 text-muted">
            <Icon name="install" size={14} className="mt-1.5 shrink-0 text-bronze" />
            نصب، تنظیم و رفع ایراد کابینت‌های موجود هم انجام می‌شود؛ جزئیات در صفحهٔ
            <Link href="/services/installation-and-repair" className="mx-1 text-walnut underline underline-offset-4">
              نصب و تعمیر کابینت
            </Link>
            آمده است.
          </p>
        </div>
      </section>

      {/* ۰۴ — Styles & materials */}
      <section className="section-y border-y border-line bg-cream/55">
        <div className="container-page">
          <SectionHeading
            index="۰۴"
            eyebrow="سبک‌ها و متریال"
            title="سبک را انتخاب کنید؛ جزئیات را با هم می‌چینیم"
            description="هر سبک، مجموعه‌ای از تصمیم‌های فنی است: نوع در، عمق قاب، رنگ، یراق و سطح. انتخاب درست، ترکیبی است که با نور و کاربری فضای شما هماهنگ باشد."
          />

          <div className="mt-9">
            <StyleExplorer styles={designStyles} />
          </div>

          <div className="mt-10 border-t border-line pt-6">
            <p className="mb-4 text-[0.7rem] font-semibold text-bronze">متریال‌هایی که با آن‌ها کار می‌کنیم</p>
            <div className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {materials.map((material) => (
                <div key={material.name} className="flex items-start gap-3 border-b border-line/70 pb-3">
                  <Icon name="layers" size={16} className="mt-1 shrink-0 text-bronze" />
                  <div>
                    <p className="text-[0.82rem] font-semibold text-ink">{material.name}</p>
                    <p className="mt-0.5 text-[0.72rem] leading-6 text-muted">{material.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeaturedWork />

      {/* ۰۶ — Advantages */}
      <section className="section-y bg-ivory">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="۰۶"
                eyebrow="چرا ترکمن"
                title="مزیتی که در جزئیات دیده می‌شود"
                description="این‌ها شعار نیستند؛ بخشی از روند کاری روزمرهٔ کارگاه هستند."
              />
              <div className="mt-6 border border-line bg-paper p-4">
                <p className="text-[0.68rem] text-muted">مشاورهٔ مستقیم با سازنده</p>
                <a href={`tel:${site.phone.tel}`} className="mt-1 flex items-center gap-2 text-[0.92rem] font-bold text-ink">
                  <Icon name="phone" size={15} className="text-bronze" />
                  <span className="num">{site.phone.display}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {advantages.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={index * 50}
                  className="group grid grid-cols-[auto_1fr] gap-4 border-b border-line py-5 sm:gap-6 sm:py-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center border border-line-dark text-walnut transition-colors group-hover:border-bronze group-hover:bg-cream">
                    <Icon name={item.icon} size={21} />
                  </span>
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[0.98rem] font-semibold text-ink">{item.title}</h3>
                      <span className="num text-[0.66rem] text-muted">{persianIndex(index + 1)}</span>
                    </div>
                    <p className="mt-1.5 max-w-xl text-[0.83rem] leading-7 text-ink-2">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ۰۷ — Process */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div aria-hidden="true" className="absolute inset-0 blueprint opacity-25" />
        <div className="container-page relative section-y">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="num text-[0.72rem] font-semibold text-bronze-soft">۰۷</span>
                <span className="eyebrow text-bronze-soft">مراحل همکاری</span>
              </div>
              <h2 className="display-sm mt-4 text-ivory">شش مرحله، از اولین تماس تا تحویل</h2>
              <p className="mt-3 max-w-xl text-[0.9rem] leading-8 text-ivory/65">
                ترتیب کار از ابتدا مشخص است تا بدانید در هر مرحله چه چیزی باید تأیید شود و قدم بعدی
                چیست.
              </p>
            </div>
            <Link href="/contact#consultation" className="btn btn-light btn-sm w-fit">
              شروع مرحلهٔ اول
              <Icon name="arrowLeft" size={15} className="icon-nudge" />
            </Link>
          </div>

          <ol className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <li key={step.title} className="border-t border-ivory/15 py-5">
                <div className="flex items-center justify-between">
                  <span className="num flex h-8 w-8 items-center justify-center border border-ivory/25 text-[0.72rem] text-bronze-soft">
                    {persianIndex(index + 1)}
                  </span>
                  {index < processSteps.length - 1 ? (
                    <Icon name="arrowLeft" size={14} className="text-ivory/25" />
                  ) : (
                    <Icon name="check" size={15} className="text-bronze-soft" />
                  )}
                </div>
                <h3 className="mt-3 text-[0.96rem] font-semibold text-ivory">{step.title}</h3>
                <p className="mt-1.5 text-[0.8rem] leading-7 text-ivory/60">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection index="۰۸" />
      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
