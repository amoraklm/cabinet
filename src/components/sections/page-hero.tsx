import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icons";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  crumbs: Crumb[];
  facts?: { label: string; value: string }[];
  children?: ReactNode;
  imagePosition?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  crumbs,
  facts,
  children,
  imagePosition = "center",
}: PageHeroProps) {
  return (
    <section className="relative border-b border-line bg-ivory">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-1/3 blueprint opacity-40 lg:block" />
      <div className="container-page relative pb-12 pt-8 lg:pb-16 lg:pt-10">
        <nav aria-label="مسیر صفحه" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-[0.72rem] text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-ink">
                خانه
              </Link>
            </li>
            {crumbs.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-line-dark">
                  /
                </span>
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-ink">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-ink" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="display mt-4 text-ink">{title}</h1>
            <p className="lead mt-5 max-w-xl">{description}</p>
            {children ? <div className="mt-7">{children}</div> : null}

            {facts && facts.length > 0 ? (
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-3">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[0.68rem] text-muted">{fact.label}</dt>
                    <dd className="mt-1 text-[0.86rem] font-semibold text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand sm:aspect-[3/2] lg:aspect-[4/3]">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                  style={{ objectPosition: imagePosition }}
                />
              </div>
              <div className="absolute -bottom-4 -right-3 hidden border border-line-dark bg-paper px-4 py-3 sm:block">
                <p className="text-[0.64rem] text-muted">کارگاه و فروشگاه</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[0.8rem] font-semibold text-ink">
                  <Icon name="pin" size={13} className="text-bronze" />
                  قم، میدان توحید
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
