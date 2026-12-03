import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { site, trustPoints, whatsappUrl } from "@/lib/site";

type CtaBandProps = {
  title?: string;
  description?: string;
  eyebrow?: string;
};

export function CtaBand({
  title = "آشپزخانه‌تان را با یک گفت‌وگو شروع کنیم.",
  description = "برای هماهنگی بازدید، انتخاب متریال و برآورد اولیه کافی است تماس بگیرید. مشاورهٔ اولیه بدون تعهد است و تصمیم نهایی با شما.",
  eyebrow = "قدم اول",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-walnut-deep text-ivory">
      <div aria-hidden="true" className="absolute inset-0 blueprint opacity-[0.35]" />
      <div aria-hidden="true" className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-bronze/10 blur-3xl" />
      <div className="container-page relative section-y">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow text-bronze-soft">{eyebrow}</span>
            <h2 className="display-sm mt-4 max-w-xl text-ivory">{title}</h2>
            <p className="mt-4 max-w-lg text-[0.92rem] leading-8 text-ivory/70">{description}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={`tel:${site.phone.tel}`} className="btn btn-light">
                <Icon name="phone" size={17} className="text-walnut" />
                <span className="num text-[0.95rem] font-bold">{site.phone.display}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-on-dark"
              >
                <Icon name="whatsapp" size={17} />
                گفت‌وگو در واتساپ
              </a>
              <Link href="/contact#consultation" className="btn btn-on-dark">
                فرم درخواست مشاوره
                <Icon name="arrowLeft" size={15} className="icon-nudge" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="border border-ivory/15 bg-ivory/[0.04] p-5">
              <p className="text-[0.7rem] font-semibold text-bronze-soft">آنچه در اولین تماس مشخص می‌شود</p>
              <ul className="mt-4 grid gap-3">
                {trustPoints.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-[0.84rem] text-ivory/80">
                    <Icon name="check" size={15} className="shrink-0 text-bronze-soft" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-start gap-2.5 border-t border-ivory/12 pt-4 text-[0.72rem] leading-6 text-ivory/55">
                <Icon name="pin" size={15} className="mt-1 shrink-0 text-bronze-soft" />
                {site.address.line}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
