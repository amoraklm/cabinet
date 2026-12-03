import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icons";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  tone?: "dark" | "light";
  action?: { label: string; href: string; icon?: IconName };
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "start",
  tone = "dark",
  action,
  className = "",
}: SectionHeadingProps) {
  const isLight = tone === "light";
  return (
    <div
      className={`flex flex-col gap-6 ${
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={`max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
        <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
          {index ? (
            <span
              className={`num text-[0.72rem] font-semibold ${isLight ? "text-bronze-soft" : "text-bronze"}`}
            >
              {index}
            </span>
          ) : null}
          <span className={`eyebrow ${isLight ? "text-bronze-soft" : ""}`}>{eyebrow}</span>
        </div>
        <h2 className={`display-sm mt-4 ${isLight ? "text-ivory" : "text-ink"}`}>{title}</h2>
        {description ? (
          <p className={`mt-4 max-w-xl text-[0.95rem] leading-[2] ${isLight ? "text-ivory/70" : "text-ink-2"} ${align === "center" ? "mx-auto" : ""}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className={`arrow-link shrink-0 ${isLight ? "text-ivory border-ivory/30 hover:text-bronze-soft hover:border-bronze-soft" : ""}`}
        >
          {action.label}
          <Icon name={action.icon ?? "arrowLeft"} size={16} className="icon-nudge" />
        </Link>
      ) : null}
    </div>
  );
}

export function FactRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-3.5 last:border-b-0">
      <dt className="text-[0.78rem] text-muted">{label}</dt>
      <dd className="text-[0.85rem] font-medium text-ink text-left">{value}</dd>
    </div>
  );
}
