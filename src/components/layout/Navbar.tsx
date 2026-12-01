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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-navy/95 py-3 shadow-lg shadow-black/20 backdrop-blur" : "bg-transparent py-5 md:py-7"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" aria-label={`${siteConfig.name} home`} onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center md:flex">
          {siteConfig.nav.map((item, i) => {
            const isContact = item.href === "#contact";
            const isActive = active === item.href;
            if (isContact) {
              return (
                <li key={item.href} className="ml-6">
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className="rounded-full bg-ocean px-6 py-2.5 font-heading text-sm font-medium text-white shadow-lg shadow-ocean/30 transition-colors hover:bg-sky"
                  >
                    {item.label}
                  </a>
                </li>
              );
            }
            return (
              <li key={item.href} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-5 h-3 w-px bg-white/35" />}
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`font-heading text-[0.95rem] transition-colors hover:text-sky ${
                    isActive ? "text-sky" : "text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-md text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-white/10 md:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-8">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block border-l-2 py-3 pl-4 font-heading text-base transition-colors ${
                  active === item.href ? "border-sky text-sky" : "border-transparent text-white hover:text-sky"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
