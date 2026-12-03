"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";
import {
  categoryLabel,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";

type Filter = ProjectCategory | "all";

const spanFor = (project: Project) => {
  if (project.layout === "wide") return "lg:col-span-8";
  return "lg:col-span-4";
};

const aspectFor = (project: Project) => {
  if (project.layout === "wide") return "aspect-[16/11]";
  if (project.layout === "tall") return "aspect-[4/5]";
  return "aspect-[4/3]";
};

export function PortfolioGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<{ slug: string; index: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter, projects],
  );

  const active = lightbox ? projects.find((project) => project.slug === lightbox.slug) : null;
  const totalImages = active?.gallery.length ?? 0;

  const step = useCallback(
    (direction: number) => {
      setLightbox((current) => {
        if (!current) return current;
        const project = projects.find((item) => item.slug === current.slug);
        if (!project) return current;
        const next = (current.index + direction + project.gallery.length) % project.gallery.length;
        return { ...current, index: next };
      });
    },
    [projects],
  );

  useEffect(() => {
    if (!lightbox) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowLeft") step(1);
      if (event.key === "ArrowRight") step(-1);
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [lightbox, step]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="فیلتر نمونه‌کارها بر اساس نوع">
        {projectCategories.map((category) => (
          <button
            key={category.key}
            type="button"
            onClick={() => setFilter(category.key)}
            data-active={filter === category.key}
            aria-pressed={filter === category.key}
            className="chip"
          >
            {category.label}
          </button>
        ))}
      </div>

      <p className="mt-5 text-[0.74rem] text-muted" aria-live="polite">
        <span className="num">{toPersianDigits(visible.length)}</span> طرح در این دسته نمایش داده می‌شود.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {visible.map((project, index) => (
          <article
            key={project.slug}
            className={`group flex flex-col ${spanFor(project)}`}
            style={{ animation: `fade-up 0.5s var(--ease-brand) both`, animationDelay: `${Math.min(index, 6) * 60}ms` }}
          >
            <div className={`relative overflow-hidden bg-sand ${aspectFor(project)}`}>
              <button
                type="button"
                onClick={() => setLightbox({ slug: project.slug, index: 0 })}
                className="absolute inset-0 z-10 h-full w-full cursor-zoom-in"
                aria-label={`نمایش گالری ${project.title}`}
              >
                <span className="sr-only">بزرگ‌نمایی تصویر</span>
              </button>
              <div className="img-zoom h-full w-full">
                <Image
                  src={project.cover}
                  alt={project.coverAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover"
                />
              </div>
              <span className="pointer-events-none absolute top-3 right-3 z-20 border border-ivory/25 bg-ink/55 px-2 py-0.5 text-[0.62rem] text-ivory backdrop-blur-sm">
                طرح نمایشی
              </span>
              <span className="pointer-events-none absolute bottom-3 left-3 z-20 flex h-9 w-9 items-center justify-center bg-ivory/92 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Icon name="expand" size={16} />
              </span>
            </div>

            <div className="flex items-start justify-between gap-4 border-b border-line py-3">
              <div className="min-w-0">
                <p className="text-[0.68rem] text-bronze">{categoryLabel(project.category)}</p>
                <h3 className="mt-1 truncate text-[0.95rem] font-semibold text-ink">
                  <Link href={`/portfolio/${project.slug}`} className="transition-colors hover:text-walnut">
                    {project.title}
                  </Link>
                </h3>
              </div>
              <Link
                href={`/portfolio/${project.slug}`}
                aria-label={`جزئیات ${project.title}`}
                className="mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-line-dark text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
              >
                <Icon name="arrowLeft" size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="border border-line-dark bg-paper p-10 text-center">
          <p className="text-[0.95rem] text-ink">برای این دسته هنوز طرحی ثبت نشده است.</p>
          <Link href="/contact" className="arrow-link mt-4">
            برای اجرای همین سبک مشاوره بگیرید
            <Icon name="arrowLeft" size={15} />
          </Link>
        </div>
      ) : null}

      {/* Lightbox */}
      {active && lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`گالری ${active.title}`}
          className="fixed inset-0 z-[90] flex flex-col bg-ink/95 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 text-ivory">
            <div>
              <p className="text-[0.7rem] text-bronze-soft">{categoryLabel(active.category)}</p>
              <h2 className="mt-1 text-[0.95rem] font-semibold">{active.title}</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="num hidden text-[0.74rem] text-ivory/60 sm:inline">
                {toPersianDigits(lightbox.index + 1)} / {toPersianDigits(totalImages)}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="بستن گالری"
                className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-ink"
              >
                <Icon name="close" size={18} />
              </button>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center py-4">
            <div className="relative h-full max-h-[68vh] w-full">
              <Image
                src={active.gallery[lightbox.index].src}
                alt={active.gallery[lightbox.index].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="object-contain"
                priority
              />
            </div>

            {totalImages > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="تصویر بعدی"
                  className="absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/25 bg-ink/40 text-ivory transition-colors hover:bg-ivory hover:text-ink"
                >
                  <Icon name="arrowLeft" size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="تصویر قبلی"
                  className="absolute left-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 rotate-180 items-center justify-center border border-ivory/25 bg-ink/40 text-ivory transition-colors hover:bg-ivory hover:text-ink"
                >
                  <Icon name="arrowLeft" size={18} />
                </button>
              </>
            ) : null}
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 border-t border-ivory/15 pt-3 sm:flex-row">
            <p className="text-center text-[0.72rem] leading-6 text-ivory/60 sm:text-right">
              تصویر مرجع سبک و متریال — برای مشاهدهٔ مشخصات طرح، صفحهٔ جزئیات را ببینید.
            </p>
            <Link
              href={`/portfolio/${active.slug}`}
              className="btn btn-light btn-sm"
              onClick={() => setLightbox(null)}
            >
              جزئیات طرح
              <Icon name="arrowLeft" size={14} />
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
}
