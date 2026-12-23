"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/lib/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const sections = siteConfig.nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky inset-x-0 top-0 z-50 border-b border-line bg-navy/95 backdrop-blur-md transition-shadow duration-300 ${
        solid ? "shadow-lg shadow-navy/60" : ""
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-5 px-4 py-3.5 sm:px-8 md:py-[18px]"
      >
        <a href="#home" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
          <Logo showTagline size="lg" />
        </a>

        <ul className="hidden items-center gap-8 text-[0.95rem] font-medium md:flex">
          {siteConfig.nav.map((item) => {
            const isContact = item.href === "#contact";
            const isActive = active === item.href;
            if (isContact) {
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className="rounded-full bg-sky px-[22px] py-3 font-semibold text-navy transition-colors hover:bg-[#73D3F7]"
                  >
                    {item.label}
                  </a>
                </li>
              );
            }
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`transition-colors hover:text-sky ${isActive ? "text-sky" : "text-mist"}`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-xl border border-field text-mist md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className="md:hidden">
        <ul className="mx-auto flex max-w-[1280px] flex-col px-5 pt-1 pb-6">
          {siteConfig.nav.map((item) => {
            const isContact = item.href === "#contact";
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={
                    isContact
                      ? "mt-[18px] block rounded-full bg-sky px-[22px] py-[15px] text-center font-semibold text-navy"
                      : `block border-b border-line px-1 py-3.5 text-lg font-medium transition-colors ${
                          active === item.href ? "text-sky" : "text-mist hover:text-sky"
                        }`
                  }
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
