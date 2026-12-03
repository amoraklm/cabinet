import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { site, whatsappUrl } from "@/lib/site";

/** نوار اقدام ثابت در موبایل — کوتاه‌ترین مسیر تا تماس واقعی. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-3 gap-px bg-line">
        <a
          href={`tel:${site.phone.tel}`}
          className="flex flex-col items-center justify-center gap-1 bg-ink py-2.5 text-ivory"
          aria-label={`تماس تلفنی با ${site.name}`}
        >
          <Icon name="phone" size={19} />
          <span className="text-[0.68rem] font-semibold">تماس فوری</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 bg-paper py-2.5 text-ink"
        >
          <Icon name="whatsapp" size={19} className="text-walnut" />
          <span className="text-[0.68rem] font-semibold">واتساپ</span>
        </a>
        <Link
          href="/contact#consultation"
          className="flex flex-col items-center justify-center gap-1 bg-paper py-2.5 text-ink"
        >
          <Icon name="blueprint" size={19} className="text-bronze" />
          <span className="text-[0.68rem] font-semibold">مشاوره</span>
        </Link>
      </div>
    </div>
  );
}
