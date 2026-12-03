import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { services } from "@/lib/services";
import { nav, site, whatsappUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 left-1/2 w-[130%] -translate-x-1/2 select-none text-center text-[22vw] font-extrabold leading-none text-ivory/[0.035]"
      >
        ترکمن
      </div>

      <div className="container-page relative py-14 lg:py-18">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.85fr_1fr_1.1fr] lg:gap-8">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-[0.86rem] leading-8 text-ivory/65">
              کارگاه طراحی و ساخت کابینت اختصاصی در قم؛ آشپزخانه، کمد دیواری و تجهیزات دکوراتیو با
              اجرای اصولی و نظارت مستقیم مهدی ترکمن.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 border border-ivory/15 px-3 py-1.5 text-[0.72rem] text-bronze-soft">
              <Icon name="diamond" size={11} />
              {site.experience} تجربهٔ ساخت
            </div>
          </div>

          <nav aria-label="دسترسی سریع">
            <h2 className="mb-4 text-[0.7rem] font-semibold tracking-[0.03em] text-bronze-soft">صفحات</h2>
            <ul className="space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.86rem] text-ivory/70 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact#consultation"
                  className="text-[0.86rem] text-ivory/70 transition-colors hover:text-ivory"
                >
                  ثبت درخواست مشاوره
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="خدمات">
            <h2 className="mb-4 text-[0.7rem] font-semibold tracking-[0.03em] text-bronze-soft">خدمات</h2>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[0.86rem] text-ivory/70 transition-colors hover:text-ivory"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-[0.7rem] font-semibold tracking-[0.03em] text-bronze-soft">
              ارتباط با کارگاه
            </h2>
            <ul className="space-y-3.5 text-[0.84rem] text-ivory/70">
              <li>
                <a
                  href={`tel:${site.phone.tel}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ivory"
                >
                  <Icon name="phone" size={16} className="text-bronze-soft" />
                  <span className="num font-semibold text-ivory">{site.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ivory"
                >
                  <Icon name="whatsapp" size={16} className="text-bronze-soft" />
                  گفت‌وگو در واتساپ
                </a>
              </li>
              <li className="flex gap-2.5 leading-7">
                <Icon name="pin" size={16} className="mt-1 shrink-0 text-bronze-soft" />
                <span>{site.address.line}</span>
              </li>
              <li>
                <a
                  href={site.map.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ivory"
                >
                  <Icon name="route" size={16} className="text-bronze-soft" />
                  مسیریابی به کارگاه
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-ivory/12 pt-5">
          <p className="text-[0.7rem] leading-6 text-ivory/55">
            تصاویر نمونه‌کارها در حال حاضر تصاویر مرجع سبک و متریال هستند و به‌عنوان عکس پروژهٔ واقعی
            معرفی نمی‌شوند؛ پس از دریافت تصاویر پروژه‌های اجراشده، جایگزین خواهند شد.
          </p>
          <div className="mt-4 flex flex-col gap-3 text-[0.72rem] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© تمامی حقوق این وب‌سایت برای کابینت‌سازی ترکمن محفوظ است.</p>
            <p className="flex items-center gap-2">
              <span>طراحی و ساخت اختصاصی در قم</span>
              <span aria-hidden="true" className="h-3 w-px bg-ivory/20" />
              <span>مهدی ترکمن</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
