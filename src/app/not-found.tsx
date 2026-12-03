import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { site } from "@/lib/site";

export const metadata = {
  title: "صفحه پیدا نشد",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div aria-hidden="true" className="absolute inset-0 blueprint opacity-40" />
      <div className="container-page relative flex min-h-[64vh] flex-col items-center justify-center py-20 text-center">
        <span className="num text-[0.78rem] font-semibold text-bronze">۴۰۴</span>
        <h1 className="display-sm mt-4 max-w-2xl text-ink">این صفحه در نقشهٔ سایت پیدا نشد</h1>
        <p className="mt-4 max-w-md text-[0.9rem] leading-8 text-ink-2">
          ممکن است نشانی تغییر کرده باشد. از مسیرهای زیر ادامه دهید یا مستقیم با کارگاه تماس بگیرید.
        </p>

        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            بازگشت به صفحهٔ اصلی
            <Icon name="arrowLeft" size={16} className="icon-nudge" />
          </Link>
          <Link href="/portfolio" className="btn btn-outline">
            نمونه‌کارها
          </Link>
          <a href={`tel:${site.phone.tel}`} className="btn btn-outline">
            <Icon name="phone" size={16} className="text-bronze" />
            <span className="num">{site.phone.display}</span>
          </a>
        </div>

        <nav aria-label="مسیرهای پیشنهادی" className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.8rem]">
          {[
            { label: "خدمات", href: "/services" },
            { label: "دربارهٔ ما", href: "/about" },
            { label: "تماس با ما", href: "/contact" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="text-ink-2 underline-offset-4 transition-colors hover:text-walnut hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
