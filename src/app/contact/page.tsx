import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { ContactForm } from "@/components/ui/contact-form";
import { Icon } from "@/components/ui/icons";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "تماس با کابینت‌سازی ترکمن در قم | مشاوره و درخواست بازدید",
  description:
    "راه‌های تماس با کابینت‌سازی ترکمن: شمارهٔ ۰۹۱۲۵۵۱۹۲۵۴، واتساپ، آدرس کارگاه در قم، میدان توحید، خیابان مالک اشتر و فرم درخواست مشاوره و اندازه‌گیری.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "تماس با کابینت‌سازی ترکمن",
    description: "مشاوره، بازدید و اندازه‌گیری کابینت در قم. شمارهٔ تماس: ۰۹۱۲۵۵۱۹۲۵۴",
    url: "/contact",
    images: ["/images/hero-kitchen.jpg"],
  },
};

const prepareItems = [
  "ابعاد تقریبی فضا یا نقشهٔ خانه",
  "یک یا دو تصویر از وضعیت فعلی",
  "سبک مورد علاقه (مدرن، کلاسیک، نئوکلاسیک)",
  "بازهٔ بودجه‌ای که در نظر دارید",
];

const contactTiles = [
  {
    icon: "phone" as const,
    label: "تماس مستقیم",
    value: site.phone.display,
    href: `tel:${site.phone.tel}`,
    note: "هماهنگی بازدید در روزهای کاری",
  },
  {
    icon: "whatsapp" as const,
    label: "واتساپ",
    value: "ارسال پیام و تصویر فضا",
    href: whatsappUrl,
    note: "برای ارسال عکس و توضیح اولیه",
    external: true,
  },
  {
    icon: "pin" as const,
    label: "نشانی کارگاه",
    value: site.address.line,
    href: site.map.directions,
    note: "مراجعه با هماهنگی قبلی",
    external: true,
  },
  {
    icon: "route" as const,
    label: "مسیریابی",
    value: "باز کردن در نقشه",
    href: site.map.directions,
    note: "مختصات تقریبی میدان توحید",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-ivory">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 blueprint opacity-40 lg:block" />
        <div className="container-page relative pb-12 pt-8 lg:pb-16">
          <nav aria-label="مسیر صفحه" className="mb-8">
            <ol className="flex items-center gap-2 text-[0.72rem] text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  خانه
                </Link>
              </li>
              <li aria-hidden="true" className="text-line-dark">
                /
              </li>
              <li className="text-ink" aria-current="page">
                تماس با ما
              </li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="eyebrow">تماس با ما</span>
              <h1 className="display mt-4 text-ink">
                یک تماس، تا مرحلهٔ <span className="text-walnut">اندازه‌گیری</span>
              </h1>
              <p className="lead mt-4 max-w-lg">
                برای مشاوره، هماهنگی بازدید یا سفارش طراحی و ساخت، از هر کدام از راه‌های زیر می‌توانید
                ارتباط بگیرید. پاسخ‌گویی تلفنی سریع‌ترین راه است.
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a href={`tel:${site.phone.tel}`} className="btn btn-primary min-h-[3.15rem] px-6">
                  <Icon name="phone" size={17} />
                  <span className="num">{site.phone.display}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline min-h-[3.15rem] px-6"
                >
                  <Icon name="whatsapp" size={17} className="text-bronze" />
                  شروع گفت‌وگو در واتساپ
                </a>
              </div>

              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {contactTiles.map((tile) => (
                  <div key={tile.label} className="border border-line bg-paper p-3.5">
                    <dt className="flex items-center gap-2 text-[0.68rem] text-muted">
                      <Icon name={tile.icon} size={14} className="text-bronze" />
                      {tile.label}
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={tile.href}
                        {...(tile.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="block text-[0.82rem] font-semibold leading-6 text-ink transition-colors hover:text-walnut"
                      >
                        {tile.value}
                      </a>
                      <span className="mt-0.5 block text-[0.66rem] text-muted">{tile.note}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-line-dark bg-paper p-3">
                <div className="relative h-[300px] w-full overflow-hidden bg-sand sm:h-[380px]">
                  <iframe
                    title="نقشهٔ تقریبی موقعیت کابینت‌سازی ترکمن در قم"
                    src={site.map.embed}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-col gap-2 px-1 pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-start gap-2 text-[0.68rem] leading-6 text-muted">
                    <Icon name="pin" size={13} className="mt-1 shrink-0 text-bronze" />
                    موقعیت روی نقشه تقریبی است؛ برای مسیر دقیق از دکمهٔ مسیریابی استفاده کنید.
                  </p>
                  <a
                    href={site.map.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm shrink-0"
                  >
                    <Icon name="route" size={14} className="text-bronze" />
                    مسیریابی
                  </a>
                </div>
              </div>

              <div className="mt-3 flex items-start gap-2.5 border border-line bg-cream/60 p-3.5 text-[0.74rem] leading-7 text-ink-2">
                <Icon name="clock" size={15} className="mt-1 shrink-0 text-bronze" />
                <span>
                  <strong className="font-semibold text-ink">ساعات کاری:</strong> {site.hoursNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-paper" id="consultation">
        <div className="container-page scroll-mt-28 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-5">
              <span className="eyebrow">۰۱ / درخواست مشاوره</span>
              <h2 className="display-sm mt-3 text-ink">اطلاعات اولیه را ثبت کنید</h2>
              <p className="mt-2 max-w-xl text-[0.86rem] leading-7 text-ink-2">
                فرم را کامل کنید تا برای هماهنگی بازدید تماس بگیریم. اگر ترجیح می‌دهید منتظر نمانید،
                شمارهٔ کارگاه همیشه در دسترس است.
              </p>
            </div>
            <ContactForm />
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-line-dark bg-ivory p-5">
              <h2 className="flex items-center gap-2 text-[0.95rem] font-bold text-ink">
                <Icon name="ruler" size={17} className="text-bronze" />
                پیش از تماس، این‌ها را آماده کنید
              </h2>
              <ul className="mt-4 grid gap-3">
                {prepareItems.map((item, index) => (
                  <li key={item} className="flex items-start gap-3 text-[0.82rem] leading-7 text-ink-2">
                    <span className="num mt-0.5 text-[0.68rem] text-bronze">۰{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-line pt-3 text-[0.72rem] leading-6 text-muted">
                داشتن این اطلاعات، زمان بازدید و برآورد را کوتاه‌تر می‌کند؛ اما برای شروع، فقط یک تماس
                کافی است.
              </p>
            </div>

            <div className="relative mt-4 overflow-hidden bg-charcoal p-5 text-ivory">
              <div aria-hidden="true" className="absolute inset-0 blueprint opacity-20" />
              <div className="relative">
                <p className="text-[0.68rem] text-bronze-soft">ارتباط مستقیم با سازنده</p>
                <a
                  href={`tel:${site.phone.tel}`}
                  className="num mt-2 block text-[1.55rem] font-extrabold leading-none text-ivory"
                >
                  {site.phone.display}
                </a>
                <p className="mt-3 text-[0.76rem] leading-7 text-ivory/65">
                  مهدی ترکمن — کابینت‌سازی ترکمن، قم
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-on-dark btn-sm">
                    <Icon name="whatsapp" size={15} />
                    ارسال پیام در واتساپ
                  </a>
                  <Link href="/portfolio" className="btn btn-light btn-sm">
                    دیدن نمونه‌کارها
                    <Icon name="arrowLeft" size={14} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-4 border border-line bg-paper p-4">
              <h2 className="flex items-center gap-2 text-[0.82rem] font-bold text-ink">
                <Icon name="diamond" size={12} className="text-bronze" />
                اطلاعات فرم کجا ذخیره می‌شود؟
              </h2>
              <p className="mt-2 text-[0.74rem] leading-7 text-muted">
                اطلاعات ارسالی در پایگاه‌دادهٔ همین وب‌سایت ذخیره می‌شود و فقط برای پیگیری درخواست شما
                استفاده می‌گردد. هیچ اطلاعاتی به سرویس‌های تبلیغاتی یا واسطه فروخته نمی‌شود.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        eyebrow="کارگاه در قم"
        title="اگر پاسخ سؤال‌تان را پیدا نکردید، تماس بگیرید."
        description="برای سؤال دربارهٔ متریال، قیمت تقریبی یا زمان‌بندی اجرا، مستقیم با کارگاه صحبت کنید؛ بدون واسطه و بدون پاسخ آماده."
      />
    </>
  );
}
