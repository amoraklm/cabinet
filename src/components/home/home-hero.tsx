import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { site } from "@/lib/site";

const facts = [
  { value: "۳۰+", label: "سال تجربهٔ ساخت" },
  { value: "قم", label: "محدودهٔ طراحی و اجرا" },
  { value: "۶", label: "گروه خدمات تخصصی" },
];

const specialties = [
  "کابینت آشپزخانه",
  "کابینت MDF",
  "کابینت فلزی",
  "کمد دیواری",
  "میز و تجهیزات دکوراتیو",
  "سبک کلاسیک",
  "نئوکلاسیک",
  "مدرن",
  "سطح مات و براق",
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-full blueprint opacity-[0.55] [mask-image:linear-gradient(to_left,transparent,black_55%)]"
      />

      <div className="container-page relative grid gap-9 pb-12 pt-8 lg:grid-cols-12 lg:gap-11 lg:pb-16 lg:pt-12">
        <div className="flex flex-col justify-center lg:col-span-6 lg:py-4">
          <div className="flex flex-wrap items-center gap-2.5 text-[0.7rem] font-medium text-ink-2">
            <span className="h-px w-7 bg-bronze" aria-hidden="true" />
            <span>کارگاه کابینت‌سازی در قم</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-bronze/60" />
            <span className="text-muted">{site.experience} تجربه</span>
          </div>

          <h1 className="display mt-5 text-ink">
            کابینتی که به اندازه{" "}
            <span className="accent-underline text-walnut">خانه شما</span> ساخته می‌شود
          </h1>

          <p className="lead mt-5 max-w-lg">
            کابینت‌سازی ترکمن، بیش از سه دهه است که آشپزخانه، کمد دیواری و تجهیزات دکوراتیو را در قم
            طراحی، ساخت و نصب می‌کند؛ با اندازه‌گیری واقعی فضا، انتخاب شفاف متریال و نظارتی که تا
            لحظهٔ تحویل ادامه دارد.
          </p>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
            <Link href="/contact#consultation" className="btn btn-primary min-h-[3.15rem] px-6">
              درخواست مشاوره و بازدید
              <Icon name="arrowLeft" size={17} className="icon-nudge" />
            </Link>
            <Link href="/portfolio" className="btn btn-outline min-h-[3.15rem] px-6">
              <Icon name="expand" size={16} className="text-bronze" />
              دیدن نمونه‌کارها
            </Link>
          </div>

          <a
            href={`tel:${site.phone.tel}`}
            className="mt-5 inline-flex w-fit items-center gap-2 text-[0.82rem] text-ink-2 transition-colors hover:text-walnut"
          >
            <Icon name="phone" size={15} className="text-bronze" />
            ترجیح می‌دهید تماس بگیرید؟
            <span className="num font-bold text-ink">{site.phone.display}</span>
          </a>

          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-5 sm:gap-5">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="num block text-[1.55rem] font-extrabold leading-none text-ink sm:text-[1.8rem]">
                    {fact.value}
                  </span>
                  <span className="mt-2 block text-[0.68rem] leading-5 text-muted">{fact.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <div className="corner-marks absolute -inset-2 z-10 hidden lg:block" aria-hidden="true" />
            <div className="relative aspect-[4/3] overflow-hidden bg-sand sm:aspect-[16/11] lg:aspect-[4/5]">
              <Image
                src="/images/hero-kitchen.jpg"
                alt="آشپزخانهٔ مدرن با کابینت‌های چوبی تیره، جزیرهٔ مرمری و نور طبیعی"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/55 to-transparent" aria-hidden="true" />

              <div className="absolute bottom-4 right-4 left-4 flex items-end justify-between gap-3 sm:bottom-5 sm:right-5 sm:left-5">
                <div className="border border-ivory/20 bg-ivory/95 px-3.5 py-3 backdrop-blur-sm sm:px-4">
                  <p className="flex items-baseline gap-1.5">
                    <span className="num text-[1.5rem] font-extrabold leading-none text-ink sm:text-[1.75rem]">۳۰+</span>
                    <span className="text-[0.68rem] font-semibold text-ink">سال تجربه</span>
                  </p>
                  <p className="mt-1.5 text-[0.62rem] text-muted">در طراحی و ساخت کابینت</p>
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex h-10 w-10 items-center justify-center border border-ivory/40 bg-ink/30 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-ink"
                  aria-label="مشاهدهٔ نمونه‌کارها"
                >
                  <Icon name="arrowLeft" size={17} />
                </Link>
              </div>
            </div>

            <p className="mt-3 flex items-center justify-between gap-3 text-[0.64rem] text-muted">
              <span>آشپزخانه / نمای گردو با صفحهٔ روشن</span>
              <span className="latin tracking-[0.14em] text-muted/80">TORKMAN · QOM</span>
            </p>
          </div>
        </div>
      </div>

      {/* Specialties marquee */}
      <div className="border-y border-line bg-cream/70">
        <div className="marquee py-3">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                {specialties.map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-5 px-5 text-[0.74rem] text-ink-2">
                    <Icon name="diamond" size={8} className="text-bronze" />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
