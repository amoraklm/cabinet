import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
  compact?: boolean;
  onClick?: () => void;
};

/**
 * نشان برند: ارتفاع کابینت با دو طبقه و ستون میانی — برداشتی از نمای اجرایی کابینت
 * که در عین سادگی، حرف «ت» را هم در ساختار خود دارد.
 */
export function LogoMark({ className = "h-10 w-10", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const stroke = tone === "light" ? "#F5F1E8" : "#1E1D19";
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="نشان کابینت‌سازی ترکمن"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="4" y="4" width="32" height="32" stroke={stroke} strokeWidth="2" />
      <path d="M4 15.5h32M20 15.5V36" stroke={stroke} strokeWidth="2" />
      <path d="M12 9.75h4M24 9.75h4" stroke={stroke} strokeWidth="1.4" />
      <path d="M25.5 25.5h6.5v6.5h-6.5z" fill="#A9825A" />
    </svg>
  );
}

export function Logo({ variant = "dark", className = "", compact = false, onClick }: LogoProps) {
  const isLight = variant === "light";
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name} — صفحهٔ اصلی`}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <LogoMark tone={variant} className={compact ? "h-9 w-9" : "h-10 w-10 sm:h-11 sm:w-11"} />
      <span className="flex flex-col items-start leading-none">
        <span
          className={`text-[1.02rem] font-extrabold tracking-tight sm:text-[1.12rem] ${
            isLight ? "text-ivory" : "text-ink"
          }`}
        >
          ترکمن
        </span>
        <span
          className={`mt-1 text-[0.6rem] font-medium tracking-[0.02em] ${
            isLight ? "text-ivory/60" : "text-muted"
          }`}
        >
          کابینت‌سازی
        </span>
      </span>
      <span className="sr-only">{site.name}</span>
    </Link>
  );
}
