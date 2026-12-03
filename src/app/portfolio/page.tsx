import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Icon } from "@/components/ui/icons";
import { PortfolioGallery } from "@/components/ui/portfolio-gallery";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "نمونه‌کارها و طرح‌های کابینت | کابینت‌سازی ترکمن در قم",
  },
  description:
    "گالری طرح‌های کابینت آشپزخانه، کمد دیواری، کابینت MDF و فلزی در سبک مدرن، کلاسیک و نئوکلاسیک. طرح‌ها را بر اساس نوع کابینت فیلتر کنید و جزئیات هر طرح را ببینید.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "نمونه‌کارها و طرح‌های کابینت — کابینت‌سازی ترکمن",
    description: "گالری طرح‌های کابینت در سبک‌های مدرن، کلاسیک، نئوکلاسیک و مات و براق.",
    url: "/portfolio",
    images: ["/images/kitchen-neoclassic.jpg"],
  },
};

const evaluationGuide = [
  {
    title: "درزها و هم‌سطحی درها",
    text: "درِ کابینت باید در یک صفحه بنشیند و فاصله‌های دو طرف آن یکسان باشد. درز نامنظم، معمولاً نشانهٔ تنظیم نبودن یا نصب نادرست است.",
  },
  {
    title: "کیفیت لبه و سطح",
    text: "لبهٔ درها و کشوها باید هم‌رنگ و بدون موج باشد. بافت سطح در نور مایل به‌خوبی دیده می‌شود؛ همان‌جا سطح را بررسی کنید.",
  },
  {
    title: "یراق و عملکرد بازشو",
    text: "لولا، ریل و دستگیره‌ها کیفیت حرکت را تعیین می‌کنند. یک در خوب، بدون صدا و با مقاومت یکنواخت باز و بسته می‌شود.",
  },
  {
    title: "تقسیم‌بندی داخلی",
    text: "زیبایی بیرون کافی نیست؛ کشوها، طبقات و ارتفاع آویزها باید با وسایل واقعی شما هماهنگ باشند.",
  },
];

const toFa = (value: number) => String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

export default function PortfolioPage() {
  const categoriesCount = new Set(projects.map((project) => project.category)).size;

  return (
    <>
      <PageHero
        eyebrow="نمونه‌کارها"
        title="طرح‌ها را ببینید، جزئیات را مقایسه کنید"
        description="این گالری، مجموعه‌ای از طرح‌های پیشنهادی در سبک‌ها و متریال‌های مختلف است: از نمای گردوی مات تا قاب‌بندی نئوکلاسیک و کمد دیواری مینیمال. هر طرح به صفحهٔ جزئیات خودش وصل است."
        image="/images/kitchen-neoclassic.jpg"
        imageAlt="آشپزخانهٔ نئوکلاسیک روشن با کابینت‌های قاب‌دار"
        crumbs={[{ label: "نمونه‌کارها" }]}
        facts={[
          { label: "طرح‌های گالری", value: `${toFa(projects.length)} طرح` },
          { label: "دستهٔ کابینت", value: `${toFa(categoriesCount)} دسته` },
          { label: "محدودهٔ اجرا", value: "استان قم" },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          <Link href="/contact#consultation" className="btn btn-primary">
            سفارش طرح مشابه
            <Icon name="arrowLeft" size={16} className="icon-nudge" />
          </Link>
          <a href={`tel:${site.phone.tel}`} className="btn btn-outline">
            <Icon name="phone" size={16} className="text-bronze" />
            تماس با کارگاه
          </a>
        </div>
      </PageHero>

      <section className="section-y bg-ivory">
        <div className="container-page">
          <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">۰۱ / گالری طرح‌ها</span>
              <h2 className="display-sm mt-3 text-ink">انتخاب بر اساس نوع کابینت</h2>
            </div>
            <p className="max-w-md text-[0.78rem] leading-7 text-muted">
              تصاویر این گالری، عکس‌های مرجع سبک و متریال هستند. برای مشاهدهٔ نمونه‌کارهای اجراشده و
              بازدید حضوری، با کارگاه هماهنگ کنید.
            </p>
          </div>

          <div className="mt-6">
            <PortfolioGallery projects={projects} />
          </div>
        </div>
      </section>

      <section className="section-y border-y border-line bg-cream/50">
        <div className="container-page">
          <SectionHeading
            index="۰۲"
            eyebrow="راهنمای انتخاب"
            title="چهار نکته برای ارزیابی کیفیت کابینت"
            description="این موارد را هنگام بازدید از هر کارگاه یا نمایشگاه کابینت بررسی کنید؛ برای ما هم همین معیارها بخشی از کار روزمره است."
          />
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {evaluationGuide.map((item, index) => (
              <div key={item.title} className="border-t border-line-dark pt-4">
                <div className="flex items-baseline gap-2">
                  <span className="num text-[0.68rem] text-bronze">{`۰${index + 1}`}</span>
                  <h3 className="text-[0.95rem] font-semibold text-ink">{item.title}</h3>
                </div>
                <p className="mt-1.5 text-[0.82rem] leading-7 text-ink-2">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 border border-line bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-[0.8rem] leading-6 text-ink-2">
              <Icon name="ruler" size={16} className="mt-1 shrink-0 text-bronze" />
              طرح مورد علاقه‌تان را انتخاب کنید تا بر اساس ابعاد فضای خودتان بازطراحی شود.
            </p>
            <Link href="/contact#consultation" className="btn btn-primary btn-sm shrink-0">
              درخواست بازدید و اندازه‌گیری
              <Icon name="arrowLeft" size={14} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="از دیدن تا اجرا"
        title="طرحی را انتخاب کردید؟ ابعاد فضای خودتان را بفرستید."
        description="تصویر یا نقشهٔ تقریبی فضا را برای ما بفرستید تا دربارهٔ امکان اجرا، متریال مناسب و برآورد اولیه صحبت کنیم."
      />
    </>
  );
}
