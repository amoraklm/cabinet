import type { ReactNode, SVGProps } from "react";

/**
 * سیستم آیکون اختصاصی برند.
 * شبکهٔ ۲۴×۲۴، ضخامت خط ۱٫۵ و پایان‌های تیز — هماهنگ با زبان معماری سایت.
 */
export type IconName =
  | "phone"
  | "whatsapp"
  | "pin"
  | "route"
  | "clock"
  | "menu"
  | "close"
  | "plus"
  | "minus"
  | "check"
  | "arrowLeft"
  | "arrowDown"
  | "expand"
  | "ruler"
  | "blueprint"
  | "layers"
  | "joint"
  | "level"
  | "compass"
  | "kitchen"
  | "mdf"
  | "metal"
  | "wardrobe"
  | "table"
  | "install"
  | "diamond";

const shapes: Record<IconName, ReactNode> = {
  phone: (
    <path d="M7.2 3.5H4.4c-.8 0-1.4.7-1.3 1.5.7 7.6 5.8 13 13.4 13.9.8.1 1.5-.5 1.5-1.3v-2.8l-4.1-1.4-1.5 2c-2.5-1.1-4.5-3.1-5.6-5.7l2-1.4-1.6-4.1Z" />
  ),
  whatsapp: (
    <>
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M8.9 8.1c.3-.1.6 0 .8.4l.7 1.3c.1.3.1.5-.1.7l-.6.7c.6 1.2 1.5 2.1 2.7 2.7l.7-.6c.2-.2.5-.2.7-.1l1.4.7c.3.1.5.5.4.8-.2.9-1.1 1.6-2 1.5-3.1-.3-5.5-2.7-5.8-5.8-.1-.9.5-1.7 1.4-1.9Z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.5-5.6 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10.4" r="2.4" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="6" r="2.4" />
      <circle cx="18" cy="18" r="2.4" />
      <path d="M8.4 6h4.1a3.5 3.5 0 0 1 0 7H10a3.5 3.5 0 0 0 0 7h5.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  menu: <path d="M3.5 7.5h17M3.5 12h17M3.5 16.5h17" />,
  close: <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  arrowLeft: <path d="M19 12H4.5m0 0 6-6m-6 6 6 6" />,
  arrowDown: <path d="M12 4.5v15m0 0 6-6m-6 6-6-6" />,
  expand: <path d="M9 4.5H4.5V9M15 4.5h4.5V9M9 19.5H4.5V15M15 19.5h4.5V15" />,
  ruler: (
    <>
      <path d="m3.2 14.6 11.4-11.4 6.2 6.2L9.4 20.8z" />
      <path d="m7 10.8 1.8 1.8M10.2 7.6l1.8 1.8M13.4 4.4l1.8 1.8" />
    </>
  ),
  blueprint: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" />
      <path d="M3.5 9h17M9 3.5v17" />
      <path d="M13.5 14.5h3.5v3.5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.5 8.5 4.6L12 12.7 3.5 8.1z" />
      <path d="m4.5 12.5 7.5 4 7.5-4M4.5 16.6l7.5 4 7.5-4" />
    </>
  ),
  joint: (
    <>
      <path d="M3.5 8.5h9v-5M20.5 15.5h-9v5" />
      <path d="M12.5 8.5h4a2 2 0 0 1 2 2v1M11.5 15.5h-4a2 2 0 0 1-2-2v-1" />
    </>
  ),
  level: (
    <>
      <rect x="3" y="9" width="18" height="6" />
      <path d="M8 9v6M16 9v6M12 10.7v2.6" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
  kitchen: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" />
      <path d="M3.5 10.5h17M12 10.5v10M16 7h1.5M16 14h1.5" />
    </>
  ),
  mdf: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" />
      <path d="M8 3.5v17M15 3.5v7M15 14v6.5M3.5 12h4.5" />
    </>
  ),
  metal: (
    <>
      <path d="M4 6.5h16v13H4z" />
      <path d="M4 10.5h16M8 6.5V3.5h8v3M9 14.5h1.5M13.5 14.5H15" />
    </>
  ),
  wardrobe: (
    <>
      <rect x="4.5" y="2.5" width="15" height="19" />
      <path d="M12 2.5v19M4.5 13h15M9.5 7.5v1M14.5 7.5v1" />
    </>
  ),
  table: (
    <>
      <path d="M2.5 9.5h19M5.5 9.5v11M18.5 9.5v11M4.5 16h15" />
      <path d="M7.5 9.5V6h9v3.5" />
    </>
  ),
  install: (
    <>
      <path d="M14.5 3.5 20.5 9.5 9.5 20.5l-6-6z" />
      <path d="m8 10 1.5 1.5M11 7l1.5 1.5M5.5 17.5l1 1" />
    </>
  ),
  diamond: <path d="M12 3.5 20.5 12 12 20.5 3.5 12z" />,
};

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 20, className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {shapes[name]}
    </svg>
  );
}
