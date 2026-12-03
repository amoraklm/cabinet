import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { Icon } from "@/components/ui/icons";
import { ImageGallery } from "@/components/ui/image-gallery";
import { FactRow } from "@/components/ui/section-heading";
import { categoryLabel, getProject, projects } from "@/lib/projects";
import { site, whatsappUrl } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "طرح پیدا نشد" };
  }

  return {
    title: `${project.title} — ${categoryLabel(project.category)}`,
    description: `${project.summary} اسلوب: ${project.style}؛ متریال: ${project.material}. کابینت‌سازی ترکمن در قم.`,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: {
      title: `${project.title} | کابینت‌سازی ترکمن`,
      description: project.summary,
      url: `/portfolio/${project.slug}`,
      images: [{ url: project.cover, alt: project.coverAlt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const related = projects
    .filter((item) => item.slug !== project.slug && item.category === project.category)
    .concat(projects.filter((item) => item.slug !== project.slug && item.category !== project.category))
    .slice(0, 3);

  return (
    <>
      <section className="border-b border-line bg-ivory">
        <div className="container-page pb-10 pt-8 lg:pb-14">
          <nav aria-label="مسیر صفحه" className="mb-7">
            <ol className="flex flex-wrap items-center gap-2 text-[0.72rem] text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  خانه
                </Link>
              </li>
              <li aria-hidden="true" className="text-line-dark">
                /
              </li>
              <li>
                <Link href="/portfolio" className="transition-colors hover:text-ink">
                  نمونه‌کارها
                </Link>
              </li>
              <li aria-hidden="true" className="text-line-dark">
                /
              </li>
              <li className="text-ink" aria-current="page">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="relative aspect-[16/11] overflow-hidden bg-sand">
                <Image
                  src={project.cover}
                  alt={project.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <span className="absolute top-3 right-3 border border-ivory/25 bg-ink/55 px-2.5 py-1 text-[0.62rem] text-ivory backdrop-blur-sm">
                  تصویر مرجع سبک / طرح نمایشی
                </span>
              </div>
            </div>

            <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tag border-bronze/50 text-walnut">{categoryLabel(project.category)}</span>
                <span className="tag">{project.style}</span>
              </div>
              <h1 className="display-sm mt-4 text-ink">{project.title}</h1>
              <p className="mt-2 text-[0.8rem] text-bronze">{project.tagline}</p>
              <p className="lead mt-4">{project.summary}</p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Link href="/contact#consultation" className="btn btn-primary">
                  سفارش طرح مشابه
                  <Icon name="arrowLeft" size={16} className="icon-nudge" />
                </Link>
                <a href={`tel:${site.phone.tel}`} className="btn btn-outline">
                  <Icon name="phone" size={16} className="text-bronze" />
                  <span className="num">{site.phone.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="prose-fa">
              <h2 className="!mt-0">دربارهٔ این طرح</h2>
              {project.description.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {project.components.map((component, componentIndex) => (
                <div key={component} className="border-t border-line-dark pt-3">
                  <span className="num text-[0.66rem] text-bronze">۰{componentIndex + 1}</span>
                  <p className="mt-1 text-[0.82rem] font-medium leading-6 text-ink">{component}</p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[1.05rem] font-bold text-ink">گالری طرح</h2>
                <span className="text-[0.68rem] text-muted">برای بزرگ‌نمایی روی تصویر بزنید</span>
              </div>
              <ImageGallery items={project.gallery} columns={project.gallery.length === 2 ? 2 : 3} />
            </div>

            <div className="mt-8 flex items-start gap-2.5 border border-line bg-ivory p-4 text-[0.74rem] leading-7 text-muted">
              <Icon name="diamond" size={11} className="mt-2 shrink-0 text-bronze" />
              این صفحه یک «طرح مرجع» است؛ تصاویر نمایشی هستند و به‌عنوان پروژهٔ اجراشدهٔ واقعی معرفی
              نمی‌شوند. جزئیات اجرایی طرح مشابه شما، پس از بازدید و اندازه‌گیری مشخص می‌شود.
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/portfolio" className="arrow-link w-fit">
                بازگشت به همهٔ نمونه‌کارها
                <Icon name="arrowLeft" size={15} />
              </Link>
              <Link href={`/portfolio/${next.slug}`} className="flex items-center gap-3 text-left">
                <span className="text-[0.66rem] text-muted">طرح بعدی</span>
                <span className="text-[0.82rem] font-semibold text-ink transition-colors hover:text-walnut">
                  {next.title}
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center border border-line-dark text-ink">
                  <Icon name="arrowLeft" size={14} className="rotate-180" />
                </span>
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="border border-line-dark bg-ivory p-5">
                <h2 className="flex items-center gap-2 text-[0.9rem] font-bold text-ink">
                  <Icon name="blueprint" size={17} className="text-bronze" />
                  مشخصات طرح
                </h2>
                <dl className="mt-3">
                  <FactRow label="دستهٔ کابینت" value={categoryLabel(project.category)} />
                  <FactRow label="سبک طراحی" value={project.style} />
                  <FactRow label="نوع فضا" value={project.space} />
                  <FactRow label="متریال پیشنهادی" value={project.material} />
                  <FactRow label="محدودهٔ اجرا" value="استان قم" />
                </dl>
              </div>

              <div className="relative mt-4 overflow-hidden bg-walnut-deep p-5 text-ivory">
                <div aria-hidden="true" className="absolute inset-0 blueprint opacity-25" />
                <div className="relative">
                  <p className="text-[0.68rem] text-bronze-soft">اجرای اختصاصی</p>
                  <h2 className="mt-2 text-[1.02rem] font-bold leading-7">
                    همین سبک را برای فضای خودتان بسازیم؟
                  </h2>
                  <p className="mt-2 text-[0.78rem] leading-7 text-ivory/65">
                    ابعاد و شرایط فضا متفاوت است؛ طرح نهایی پس از بازدید تنظیم می‌شود.
                  </p>
                  <a href={`tel:${site.phone.tel}`} className="btn btn-light btn-sm mt-4 w-full">
                    <Icon name="phone" size={15} className="text-walnut" />
                    <span className="num">{site.phone.display}</span>
                  </a>
                  <Link href="/contact#consultation" className="btn btn-on-dark btn-sm mt-2 w-full">
                    ثبت درخواست مشاوره
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-[0.72rem] text-ivory/70 transition-colors hover:text-ivory"
                  >
                    <Icon name="whatsapp" size={14} className="text-bronze-soft" />
                    ارسال تصویر فضا در واتساپ
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-y border-t border-line bg-ivory">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <span className="eyebrow">طرح‌های مرتبط</span>
              <h2 className="mt-3 text-[1.35rem] font-bold text-ink">شاید این سبک‌ها هم مناسب باشد</h2>
            </div>
            <Link href="/portfolio" className="arrow-link">
              همهٔ طرح‌ها
              <Icon name="arrowLeft" size={15} />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <article key={item.slug} className="group">
                <Link href={`/portfolio/${item.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={item.cover}
                    alt={item.coverAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </Link>
                <p className="mt-2.5 text-[0.66rem] text-bronze">{categoryLabel(item.category)}</p>
                <h3 className="mt-0.5 text-[0.9rem] font-semibold text-ink">
                  <Link href={`/portfolio/${item.slug}`} className="transition-colors hover:text-walnut">
                    {item.title}
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
