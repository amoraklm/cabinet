import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Icon } from "@/components/ui/icons";
import { ImageGallery } from "@/components/ui/image-gallery";
import { LogoMark } from "@/components/ui/logo";
import { Reveal } from "@/components/ui/reveal";
import { FactRow, SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/services";
import { site, trustPoints } from "@/lib/site";

export const metadata: Metadata = {
  title: "دربارهٔ کابینت‌سازی ترکمن و مهدی ترکمن | بیش از ۳۰ سال تجربه در قم",
  description:
    "معرفی کابینت‌سازی ترکمن و رویکرد کاری مهدی ترکمن: بیش از سه دهه ساخت کابینت آشپزخانه، کمد دیواری و تجهیزات دکوراتیو در قم با اندازه‌گیری واقعی فضا و اجرای اصولی.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "دربارهٔ کابینت‌سازی ترکمن",
    description:
      "بیش از سه دهه تجربه در طراحی و ساخت کابینت اختصاصی در قم؛ کارگاهی که با اندازه‌گیری شروع می‌شود.",
    url: "/about",
    images: ["/images/workshop-bench.jpg"],
  },
};

const approach = [
  {
    icon: "ruler" as const,
    title: "اندازه‌گیری، پیش از هر پیشنهاد",
    text: "نقشه فقط وقتی معتبر است که بر ابعاد واقعی دیوار، تأسیسات و مسیر بازشوها منطبق باشد. بازدید و اندازه‌گیری بخشی از روند کار است، نه مرحلهٔ تشریفاتی.",
  },
  {
    icon: "layers" as const,
    title: "انتخاب متریال، شفاف و با دلیل",
    text: "هر متریال ویژگی‌های خودش را دارد. گزینه‌ها را با کاربری، نور و بودجه مقایسه می‌کنیم و انتخاب نهایی با اطلاع کامل شما انجام می‌شود.",
  },
  {
    icon: "joint" as const,
    title: "ساخت در کارگاه، با کنترل کیفیت",
    text: "برش، لبه‌چسبانی و مونتاژ پیش از ارسال به محل انجام می‌شود؛ قطعه‌ای که درز یا سطح نادرست دارد، به محل نصب نمی‌رود.",
  },
  {
    icon: "level" as const,
    title: "نصب و تحویل، با تنظیم نهایی",
    text: "تراز بدنه، مهار کابینت دیواری و تنظیم لولا و ریل در پایان کار انجام می‌شود؛ تحویل وقتی است که درها و کشوها درست کار کنند.",
  },
];

const specialities = [
  "طراحی و ساخت کابینت آشپزخانه",
  "ساخت کابینت MDF",
  "ساخت کابینت فلزی",
  "طراحی و ساخت کمد دیواری",
  "ساخت میز و تجهیزات دکوراتیو",
  "اجرای سبک کلاسیک",
  "اجرای سبک نئوکلاسیک",
  "اجرای سبک مدرن",
  "اجرای طراحی مات و براق",
  "طراحی سفارشی متناسب با فضای مشتری",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="دربارهٔ ما"
        title="کارگاهی که با اندازه‌گیری شروع می‌شود"
        description="کابینت‌سازی ترکمن، کارگاهی تخصصی در قم است که بیش از سه دهه تجربهٔ طراحی و ساخت کابینت آشپزخانه، کمد دیواری و تجهیزات دکوراتیو را در اختیار دارد. تمرکز ما روی چیزی است که در استفادهٔ روزمره حس می‌شود: دقت ساخت، درستی اتصالات و انتخاب درست متریال."
        image="/images/workshop-bench.jpg"
        imageAlt="میز کار کارگاه نجاری با ابزار و تراشه‌های چوب"
        crumbs={[{ label: "دربارهٔ ما" }]}
        facts={[
          { label: "بنیان‌گذار", value: "مهدی ترکمن" },
          { label: "تجربه", value: site.experience },
          { label: "محدودهٔ خدمات", value: "استان قم" },
        ]}
      />

      {/* Story */}
      <section className="section-y bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading index="۰۱" eyebrow="معرفی برند" title="سه دهه ساخت، با یک معیار: دوام در استفادهٔ روزمره" />
            <div className="prose-fa mt-5">
              <p>
                کابینت‌سازی ترکمن با نام مهدی ترکمن شناخته می‌شود؛ کارگاهی در قم، میدان توحید، خیابان مالک
                اشتر که بیش از سه دهه است در حوزهٔ ساخت کابینت و دکوراسیون داخلی مشغول به کار است. در این
                سال‌ها، مواد اولیه و سبک‌ها تغییر کرده‌اند، اما یک نکته ثابت مانده: کابینتی که درست ساخته
                نشده باشد، در سال دوم خودش را نشان می‌دهد.
              </p>
              <p>
                امروز، کابینت MDF و فلزی، نماهای مات و براق و سبک‌های کلاسیک و نئوکلاسیک تنوع زیادی به
                انتخاب‌های مشتری داده‌اند. وظیفهٔ ما این است که میان این گزینه‌ها، ترکیبی را پیدا کنیم که با
                فضای واقعی خانه، نور، تعداد افراد خانواده و بودجهٔ شما جور دربیاید.
              </p>
              <p>
                ارتباط مستقیم با مشتری، از اولین گفت‌وگو تا تحویل نهایی، بخشی از روش کار است. تصمیم‌های اصلی
                با شما گرفته می‌شود و اجرا با نظارت ادامه پیدا می‌کند تا همان چیزی تحویل داده شود که تأیید
                کرده‌اید.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={100} className="border border-line-dark bg-ivory p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-[0.92rem] font-bold text-ink">
                <Icon name="blueprint" size={18} className="text-bronze" />
                شناسنامهٔ کوتاه
              </h2>
              <dl className="mt-4">
                <FactRow label="نام مجموعه" value={site.name} />
                <FactRow label="بنیان‌گذار" value={site.owner} />
                <FactRow label="حوزهٔ فعالیت" value="کابینت و دکوراسیون داخلی" />
                <FactRow label="سابقه" value={site.experience} />
                <FactRow label="محدودهٔ خدمات" value={site.areaServed} />
                <FactRow label="محل کارگاه" value="قم، میدان توحید" />
              </dl>
              <p className="mt-4 border-t border-line pt-3 text-[0.7rem] leading-6 text-muted">
                اطلاعات تکمیلی مانند سال دقیق آغاز فعالیت یا مجوزهای صنفی، پس از ارائهٔ مستندات از سوی
                کارفرما به همین بخش اضافه می‌شود.
              </p>
            </Reveal>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {trustPoints.map((item) => (
                <div key={item} className="flex items-start gap-2 border border-line bg-paper p-3 text-[0.76rem] leading-6 text-ink-2">
                  <Icon name="check" size={13} className="mt-1 shrink-0 text-bronze" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section-y border-y border-line bg-cream/50">
        <div className="container-page">
          <SectionHeading
            index="۰۲"
            eyebrow="رویکرد کاری"
            title="چهار تصمیم که کیفیت نهایی را می‌سازد"
            description="این چهار مرحله، چارچوب ثابت کارگاه است؛ از اندازه‌گیری تا تحویل."
          />
          <div className="mt-8 grid gap-x-8 gap-y-0 sm:grid-cols-2">
            {approach.map((item, index) => (
              <Reveal key={item.title} delay={index * 70} className="border-t border-line-dark py-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-line-dark bg-paper text-walnut">
                    <Icon name={item.icon} size={21} />
                  </span>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="num text-[0.68rem] text-bronze">{`۰${index + 1}`}</span>
                      <h3 className="text-[0.98rem] font-semibold text-ink">{item.title}</h3>
                    </div>
                    <p className="mt-2 max-w-md text-[0.84rem] leading-7 text-ink-2">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop gallery */}
      <section className="section-y bg-paper">
        <div className="container-page">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">۰۳ / فضای کار</span>
              <h2 className="display-sm mt-3 text-ink">محل شکل‌گرفتن قطعه‌ها</h2>
            </div>
            <p className="max-w-sm text-[0.76rem] leading-6 text-muted">
              تصاویر زیر، عکس‌های مرجع از فضای کارگاهی و جزئیات متریال هستند تا پیش از بازدید حضوری،
              تصویری از روند کار داشته باشید.
            </p>
          </div>

          <ImageGallery
            className="mt-7"
            items={[
              { src: "/images/workshop-sander.jpg", alt: "پرداخت سطح چوب با دستگاه سمباده در کارگاه" },
              { src: "/images/workshop-blueprint.jpg", alt: "بررسی نقشهٔ اجرایی پیش از شروع ساخت کابینت" },
              { src: "/images/detail-wood.jpg", alt: "بافت و رگه‌های سطح چوب طبیعی" },
            ]}
          />
        </div>
      </section>

      {/* Founder + specialties */}
      <section className="section-y bg-ivory">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden bg-charcoal p-6 text-ivory sm:p-8">
              <div aria-hidden="true" className="absolute inset-0 blueprint opacity-25" />
              <div className="relative">
                <LogoMark tone="light" className="h-12 w-12" />
                <p className="mt-6 eyebrow text-bronze-soft">بنیان‌گذار</p>
                <h2 className="mt-3 text-[1.5rem] font-extrabold text-ivory">مهدی ترکمن</h2>
                <p className="mt-1 text-[0.76rem] text-ivory/55">کابینت‌ساز — قم</p>
                <p className="mt-4 text-[0.85rem] leading-8 text-ivory/70">
                  نظارت مستقیم بر اندازه‌گیری، انتخاب متریال و اجرا؛ ارتباطی که واسطه‌ای بین شما و کارگاه
                  نمی‌گذارد.
                </p>
                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <a href={`tel:${site.phone.tel}`} className="btn btn-light btn-sm">
                    <Icon name="phone" size={15} className="text-walnut" />
                    <span className="num">{site.phone.display}</span>
                  </a>
                  <Link href="/contact#consultation" className="btn btn-on-dark btn-sm">
                    درخواست مشاوره
                  </Link>
                </div>
                <p className="mt-5 border-t border-ivory/15 pt-3 text-[0.66rem] leading-6 text-ivory/45">
                  تصویر اختصاصی ایشان پس از دریافت از کارفرما جایگزین می‌شود.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeading index="۰۴" eyebrow="تخصص‌ها" title="آنچه در کارگاه انجام می‌شود" />
            <div className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {specialities.map((item, index) => {
                const href = index < 5 && services[index] ? `/services/${services[index].slug}` : "/services";
                return (
                  <Link
                    key={item}
                    href={href}
                    className="group flex items-center justify-between gap-3 border-b border-line py-3 text-[0.82rem] text-ink-2 transition-colors hover:text-walnut"
                  >
                    <span className="flex items-center gap-2">
                      <Icon name="diamond" size={8} className="text-bronze" />
                      {item}
                    </span>
                    <Icon name="arrowLeft" size={13} className="text-line-dark transition-colors group-hover:text-bronze" />
                  </Link>
                );
              })}
            </div>
            <div className="mt-6 flex items-start gap-2.5 border border-line bg-paper p-4">
              <Icon name="layers" size={16} className="mt-1 shrink-0 text-bronze" />
              <p className="text-[0.78rem] leading-7 text-ink-2">
                متریال شاخص کارگاه: MDF با روکش ملامینه، هایگلاس، PVC و پلی‌یورتان، روکش چوب طبیعی و ورق
                فلزی رنگ‌شده. انتخاب نهایی پس از بررسی شرایط فضا انجام می‌شود.
              </p>
            </div>
            <Link href="/services" className="arrow-link mt-6">
              مشاهدهٔ جزئیات خدمات
              <Icon name="arrowLeft" size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="کارگاه ترکمن"
        title="برای دیدن کارگاه و نمونهٔ متریال‌ها، هماهنگ کنید."
        description="بازدید حضوری از کارگاه در قم، بهترین راه برای سنجش کیفیت ساخت و انتخاب متریال است. برای هماهنگی زمان بازدید تماس بگیرید."
      />
    </>
  );
}
