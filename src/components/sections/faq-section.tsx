import { Icon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs, site } from "@/lib/site";

type FaqSectionProps = {
  items?: { q: string; a: string }[];
  index?: string;
  title?: string;
  description?: string;
};

export function FaqSection({
  items = faqs,
  index = "۰۷",
  title = "پرسش‌هایی که پیش از سفارش پرسیده می‌شود",
  description = "پاسخ‌ها کوتاه و بدون وعدهٔ غیرواقعی نوشته شده‌اند. اگر پاسخ پرسش شما اینجا نبود، تماس بگیرید.",
}: FaqSectionProps) {
  return (
    <section className="section-y border-t border-line bg-paper">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading index={index} eyebrow="پرسش‌های متداول" title={title} description={description} />
            <a href={`tel:${site.phone.tel}`} className="btn btn-outline mt-6">
              <Icon name="phone" size={16} className="text-bronze" />
              <span>پرسش من اینجا نبود</span>
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {items.map((item) => (
                <details key={item.q} className="group border-b border-line [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5">
                    <span className="text-[0.92rem] font-semibold leading-7 text-ink transition-colors group-hover:text-walnut">
                      {item.q}
                    </span>
                    <span className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center border border-line-dark text-ink transition-colors group-open:border-ink group-open:bg-ink group-open:text-ivory">
                      <Icon name="plus" size={14} className="transition-transform duration-300 group-open:rotate-45" />
                    </span>
                  </summary>
                  <div className="pb-5 pl-12 text-[0.87rem] leading-8 text-ink-2">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
