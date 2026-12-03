"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icons";

type GalleryItem = { src: string; alt: string };

export function ImageGallery({
  items,
  className = "",
  columns = 3,
}: {
  items: GalleryItem[];
  className?: string;
  columns?: 2 | 3;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex !== null ? items[openIndex] : null;

  useEffect(() => {
    if (openIndex === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowLeft") setOpenIndex((current) => (current === null ? null : (current + 1) % items.length));
      if (event.key === "ArrowRight")
        setOpenIndex((current) => (current === null ? null : (current - 1 + items.length) % items.length));
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [openIndex, items.length]);

  return (
    <>
      <div
        className={`grid gap-3 ${columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"} ${className}`}
      >
        {items.map((item, index) => (
          <button
            key={`${item.src}-${index}`}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`بزرگ‌نمایی تصویر: ${item.alt}`}
            className="group relative aspect-[4/3] overflow-hidden bg-sand text-left"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <span className="absolute bottom-2.5 left-2.5 inline-flex h-8 w-8 items-center justify-center bg-ivory/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Icon name="expand" size={15} />
            </span>
          </button>
        ))}
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          className="fixed inset-0 z-[90] flex flex-col bg-ink/95 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 text-ivory">
            <p className="text-[0.76rem] text-ivory/70">{active.alt}</p>
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label="بستن تصویر"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-ink"
            >
              <Icon name="close" size={18} />
            </button>
          </div>
          <div className="relative mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-4">
            <div className="relative h-full max-h-[72vh] w-full">
              <Image src={active.src} alt={active.alt} fill sizes="1000px" className="object-contain" priority />
            </div>
            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => setOpenIndex((current) => (current === null ? null : (current + 1) % items.length))}
                  aria-label="تصویر بعدی"
                  className="absolute right-0 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-ivory/25 bg-ink/40 text-ivory hover:bg-ivory hover:text-ink"
                >
                  <Icon name="arrowLeft" size={17} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex((current) => (current === null ? null : (current - 1 + items.length) % items.length))
                  }
                  aria-label="تصویر قبلی"
                  className="absolute left-0 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 rotate-180 items-center justify-center border border-ivory/25 bg-ink/40 text-ivory hover:bg-ivory hover:text-ink"
                >
                  <Icon name="arrowLeft" size={17} />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
