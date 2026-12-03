"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/icons";
import type { StyleKey } from "@/lib/site";

type StyleItem = {
  key: StyleKey;
  name: string;
  latin: string;
  intro: string;
  traits: string[];
  image: string;
  imageAlt: string;
  palette: string[];
};

export function StyleExplorer({ styles }: { styles: StyleItem[] }) {
  const [activeKey, setActiveKey] = useState<StyleKey>(styles[0]?.key ?? "modern");
  const active = styles.find((style) => style.key === activeKey) ?? styles[0];

  if (!active) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <div className="flex flex-wrap gap-2 lg:hidden">
          {styles.map((style) => (
            <button
              key={style.key}
              type="button"
              onClick={() => setActiveKey(style.key)}
              data-active={style.key === activeKey}
              aria-pressed={style.key === activeKey}
              className="chip"
            >
              {style.name}
            </button>
          ))}
        </div>

        <ul className="hidden lg:block" aria-label="سبک‌های طراحی">
          {styles.map((style, index) => {
            const isActive = style.key === activeKey;
            return (
              <li key={style.key} className="border-b border-line first:border-t">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveKey(style.key)}
                  className="group flex w-full items-center gap-4 py-5 text-right"
                >
                  <span className={`num text-[0.7rem] ${isActive ? "text-bronze" : "text-muted"}`}>
                    {toPersian(index + 1)}
                  </span>
                  <span className="flex-1">
                    <span
                      className={`block text-[1.35rem] font-bold transition-colors ${
                        isActive ? "text-ink" : "text-ink-2/70 group-hover:text-ink"
                      }`}
                    >
                      {style.name}
                    </span>
                    <span className="latin mt-0.5 block text-[0.62rem] tracking-[0.16em] text-muted uppercase">
                      {style.latin}
                    </span>
                  </span>
                  <Icon
                    name="arrowLeft"
                    size={18}
                    className={`transition-all duration-300 ${
                      isActive ? "text-bronze" : "-translate-x-1 text-line-dark group-hover:translate-x-0 group-hover:text-ink"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div key={active.key} className="mt-6 lg:mt-8" style={{ animation: "fade-up 0.45s var(--ease-brand) both" }}>
          <h3 className="text-[1.05rem] font-semibold text-ink">{active.name}</h3>
          <p className="mt-2 text-[0.9rem] leading-8 text-ink-2">{active.intro}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {active.traits.map((trait) => (
              <li key={trait} className="flex items-center gap-2 text-[0.78rem] text-ink-2">
                <Icon name="check" size={13} className="shrink-0 text-bronze" />
                {trait}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-[0.68rem] text-muted">پالت پیشنهادی</span>
            <div className="flex gap-1.5">
              {active.palette.map((color) => (
                <span
                  key={color}
                  className="h-5 w-5 border border-line-dark"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="relative">
          <div className="corner-marks absolute -inset-2.5 z-10 hidden lg:block" aria-hidden="true" />
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand sm:aspect-[16/11]">
            <Image
              key={active.image}
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
              style={{ animation: "fade-up 0.6s var(--ease-brand) both" }}
            />
            <span className="absolute top-4 right-4 border border-ivory/25 bg-ink/55 px-2.5 py-1 text-[0.64rem] text-ivory backdrop-blur-sm">
              {active.name} / {active.latin}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function toPersian(value: number): string {
  return String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
}
