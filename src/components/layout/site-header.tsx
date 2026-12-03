"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { services } from "@/lib/services";
import { nav, site, whatsappUrl } from "@/lib/site";

const numbers = ["۰۱", "۰۲", "۰۳", "۰۴", "۰۵"];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden border-b border-line bg-cream/60 lg:block">
        <div className="container-page flex items-center justify-between gap-6 py-2 text-[0.72rem] text-ink-2">
          <div className="flex items-center gap-6">
            <a
              href={site.map.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-walnut"
            >
              <Icon name="pin" size={14} className="text-bronze" />
              {site.address.line}
            </a>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Icon name="diamond" size={11} className="text-bronze" />
              {site.experience} تجربه در ساخت کابینت
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Icon name="clock" size={14} className="text-bronze" />
              هماهنگی بازدید با تماس تلفنی
            </span>
            <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-bronze">
              <Icon name="phone" size={14} className="text-bronze" />
              <span className="num">{site.phone.display}</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b bg-ivory/92 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "border-line shadow-[0_14px_30px_-30px_rgba(30,29,25,0.6)]" : "border-transparent"
        }`}
      >
        <div className="container-page flex h-[4.4rem] items-center justify-between gap-4 lg:h-[4.9rem]">
          <Logo />

          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = isActive(item.href);
              const isServices = item.href === "/services";
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex items-center gap-1 px-3.5 py-2 text-[0.86rem] font-medium transition-colors ${
                      active ? "text-ink" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {isServices ? (
                      <Icon
                        name="arrowDown"
                        size={12}
                        className="mt-0.5 text-bronze transition-transform duration-300 group-hover:rotate-180"
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-right bg-bronze transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>

                  {isServices ? (
                    <div className="invisible absolute right-0 top-full z-50 hidden pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 lg:block">
                      <div className="w-[22rem] border border-line bg-paper p-2 shadow-soft">
                        <p className="px-3 py-2 text-[0.66rem] font-semibold tracking-[0.04em] text-bronze">
                          خدمات تخصصی
                        </p>
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="flex items-center justify-between gap-3 px-3 py-2.5 text-[0.82rem] text-ink-2 transition-colors hover:bg-cream hover:text-ink"
                          >
                            <span className="flex items-center gap-2.5">
                              <Icon name={service.icon} size={16} className="text-bronze" />
                              {service.name}
                            </span>
                            <Icon name="arrowLeft" size={13} className="text-line-dark" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={`tel:${site.phone.tel}`}
              className="btn btn-outline btn-sm"
              aria-label={`تماس با ${site.name}: ${site.phone.compact}`}
            >
              <Icon name="phone" size={15} className="text-bronze" />
              <span className="num">{site.phone.display}</span>
            </a>
            <Link href="/contact" className="btn btn-primary btn-sm">
              دریافت مشاوره
              <Icon name="arrowLeft" size={15} className="icon-nudge" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="باز کردن منو"
            className="inline-flex h-11 w-11 items-center justify-center border border-line-dark text-ink transition-colors hover:bg-cream lg:hidden"
          >
            <Icon name="menu" size={22} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="منوی موبایل"
        className={`fixed inset-0 z-[60] lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <button
          type="button"
          aria-label="بستن منو"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/45 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          tabIndex={open ? 0 : -1}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-[24rem] flex-col overflow-y-auto bg-ivory transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Logo compact onClick={() => setOpen(false)} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="بستن منو"
              className="inline-flex h-10 w-10 items-center justify-center border border-line-dark text-ink"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          <nav aria-label="ناوبری موبایل" className="flex-1 px-5 py-3">
            <ul>
              {nav.map((item, index) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="border-b border-line/80">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between gap-3 py-4"
                    >
                      <span className="flex items-center gap-3">
                        <span className="num text-[0.68rem] text-bronze">{numbers[index]}</span>
                        <span className={`text-[1.02rem] font-semibold ${active ? "text-walnut" : "text-ink"}`}>
                          {item.label}
                        </span>
                      </span>
                      <Icon name="arrowLeft" size={16} className={active ? "text-bronze" : "text-line-dark"} />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6">
              <p className="mb-2 text-[0.68rem] font-semibold text-bronze">خدمات تخصصی</p>
              <ul className="grid grid-cols-2 gap-x-3">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 py-2.5 text-[0.78rem] text-ink-2"
                    >
                      <Icon name={service.icon} size={15} className="shrink-0 text-bronze" />
                      {service.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="border-t border-line bg-cream/60 px-5 py-5">
            <a href={`tel:${site.phone.tel}`} className="btn btn-primary w-full">
              <Icon name="phone" size={17} />
              <span className="num">{site.phone.display}</span>
            </a>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-outline btn-sm">
                درخواست مشاوره
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                <Icon name="whatsapp" size={16} className="text-bronze" />
                واتساپ
              </a>
            </div>
            <p className="mt-4 text-[0.7rem] leading-6 text-muted">{site.address.line}</p>
          </div>
        </div>
      </div>
    </>
  );
}
