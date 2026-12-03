import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { categoryLabel, featuredProjects } from "@/lib/projects";

export function FeaturedWork() {
  const [lead, second, ...rest] = featuredProjects();
  const gallery = [lead, second, ...rest].filter(Boolean);

  return (
    <section className="section-y border-t border-line bg-ivory" id="selected-work">
      <div className="container-page">
        <SectionHeading
          index="۰۵"
          eyebrow="نمونه‌کارها"
          title="طرح‌هایی برای دیدن، لمس کردن و تصمیم‌گرفتن"
          description="شش طرح منتخب از میان سبک‌ها و متریال‌هایی که در کارگاه اجرا می‌شود. هر طرح به صفحهٔ جزئیات خودش وصل است تا انتخاب آگاهانه‌تری داشته باشید."
          action={{ label: "همهٔ نمونه‌کارها", href: "/portfolio" }}
        />

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {gallery.map((project, index) => {
            const isLead = index === 0;
            const isSecond = index === 1;
            const span = isLead ? "sm:col-span-2 lg:col-span-7" : isSecond ? "lg:col-span-5" : "lg:col-span-4";
            const aspect = isLead ? "aspect-[16/11]" : isSecond ? "aspect-[4/3] lg:aspect-[4/5]" : "aspect-[4/3]";

            return (
              <Reveal
                key={project.slug}
                as="article"
                delay={index * 60}
                className={`group flex flex-col ${span}`}
              >
                <Link href={`/portfolio/${project.slug}`} className="relative block overflow-hidden bg-sand">
                  <div className={`relative w-full ${aspect}`}>
                    <div className="img-zoom h-full w-full">
                      <Image
                        src={project.cover}
                        alt={project.coverAlt}
                        fill
                        sizes={isLead ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                        className="object-cover"
                      />
                    </div>
                    <span className="absolute top-3 right-3 border border-ivory/25 bg-ink/55 px-2 py-0.5 text-[0.6rem] text-ivory backdrop-blur-sm">
                      طرح نمایشی
                    </span>
                    <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between gap-3 bg-gradient-to-t from-ink/70 to-transparent p-3.5 pt-8 text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-[0.76rem]">{project.material}</span>
                      <Icon name="arrowLeft" size={16} />
                    </span>
                  </div>
                </Link>
                <div className="flex items-start justify-between gap-3 border-b border-line py-3">
                  <div>
                    <p className="text-[0.66rem] text-bronze">{categoryLabel(project.category)}</p>
                    <h3 className="mt-0.5 text-[0.95rem] font-semibold text-ink">
                      <Link href={`/portfolio/${project.slug}`} className="transition-colors hover:text-walnut">
                        {project.title}
                      </Link>
                    </h3>
                  </div>
                  <span className="num mt-1 text-[0.66rem] text-muted">۰{index + 1}</span>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 flex items-start gap-2 border border-line bg-paper p-3.5 text-[0.72rem] leading-6 text-muted">
          <Icon name="diamond" size={11} className="mt-1.5 shrink-0 text-bronze" />
          تصاویر این بخش، مرجع سبک و متریال هستند و به‌عنوان عکس پروژهٔ اجراشدهٔ واقعی معرفی نمی‌شوند. برای
          دیدن کارهای اجراشده، درخواست بازدید حضوری بدهید.
        </p>
      </div>
    </section>
  );
}
