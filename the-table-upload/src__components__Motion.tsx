"use client";

import { useEffect } from "react";

/**
 * One small script drives the scroll effects:
 *  - [data-reveal]   gets data-shown when it scrolls into view (styles in globals.css)
 *  - [data-stagger]  numbers its children (--i) so they appear one after another
 *  - [data-progress] receives --p (0 → 1) across the first screen of scrolling
 */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) =>
      Array.from(parent.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(i % 6))),
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    let raf = 0;
    const update = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      document.querySelectorAll<HTMLElement>("[data-progress]").forEach((el) => el.style.setProperty("--p", p.toFixed(3)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    if (!reduce) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
