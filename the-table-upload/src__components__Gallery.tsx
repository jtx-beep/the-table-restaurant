"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { Heading } from "./ui";

export function Gallery() {
  const { gallery } = siteConfig;
  const items = gallery.items;
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (dir: number) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const current = open !== null ? items[open] : null;

  return (
    <section id="gallery" className="section-space">
      <div className="container-page">
        <Heading lines={gallery.heading} />
        <p data-reveal className="mt-4 text-ink/70">
          {gallery.intro}
        </p>

        <ul data-stagger className="mt-12 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((item, i) => (
            <li key={item.src + i} data-reveal className={item.wide ? "col-span-2" : ""}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden rounded-[1.25rem]"
                aria-label={`View larger: ${item.caption}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-[scale] duration-700 ease-soft group-hover:scale-[1.04] ${
                    item.wide ? "aspect-[2/1.02]" : "aspect-square"
                  }`}
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10 text-left text-sm text-white">
                  {item.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-tabletop/90"
        aria-label="Photo viewer"
      >
        {current && (
          <figure key={open} className="pop-in relative flex flex-col items-center px-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.alt} className="max-h-[78dvh] w-auto max-w-[min(92vw,70rem)] rounded-2xl object-contain" />
            <figcaption className="mt-4 text-center text-bone">
              {current.caption}
              <span className="ml-3 text-bone/60">
                {open! + 1} / {items.length}
              </span>
            </figcaption>
            <div className="mt-4 flex gap-3 text-bone">
              <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full border border-bone/30 hover:bg-bone/10" aria-label="Previous photo">
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" onClick={() => setOpen(null)} className="grid size-12 place-items-center rounded-full border border-bone/30 hover:bg-bone/10" aria-label="Close">
                <X className="size-5" />
              </button>
              <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full border border-bone/30 hover:bg-bone/10" aria-label="Next photo">
                <ChevronRight className="size-5" />
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </section>
  );
}
