"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { Logo } from "./Brand";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const book = siteConfig.hero.secondaryButton;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-linen/95 shadow-[0_1px_0_rgb(0_0_0/0.08)] backdrop-blur" : ""
      }`}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" aria-label={`${siteConfig.restaurant.name}, back to top`} onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.95rem]">
            {siteConfig.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="relative py-2 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-clay after:transition-transform after:duration-300 hover:after:scale-x-100">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={book.href} className="btn btn-ink hidden sm:inline-flex">
            {book.label}
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink/10 bg-linen lg:hidden">
          <nav aria-label="Mobile" className="container-page flex flex-col py-6">
            <ul>
              {siteConfig.nav.map((l, i) => (
                <li key={l.href} className="hero-rise border-b border-ink/10" style={{ "--d": i } as React.CSSProperties}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-serif text-3xl">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={book.href} onClick={() => setOpen(false)} className="btn btn-clay mt-8">
              {book.label}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
