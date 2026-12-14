"use client";

import { useState } from "react";
import { formatPrice, siteConfig, type MenuCategoryId } from "@/data/siteConfig";
import { Heading } from "./ui";

type Filter = MenuCategoryId | "all";

export function MenuSection() {
  const { menu } = siteConfig;
  const [active, setActive] = useState<Filter>("all");

  const filters: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...menu.categories];
  const visible = active === "all" ? menu.items : menu.items.filter((item) => item.category === active);
  const categoryLabel = (id: MenuCategoryId) => menu.categories.find((c) => c.id === id)?.label ?? id;

  return (
    <section id="menu" className="section-space bg-bone">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Heading lines={menu.heading} />
            <p data-reveal className="mt-4 max-w-md text-ink/75">
              {menu.intro}
            </p>
          </div>

          <div role="group" aria-label="Filter the menu" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:justify-end md:px-0">
            {filters.map((f) => {
              const count = f.id === "all" ? menu.items.length : menu.items.filter((i) => i.category === f.id).length;
              const on = active === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(f.id)}
                  className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                    on ? "border-ink bg-ink text-bone" : "border-ink/20 hover:border-ink/60"
                  }`}
                >
                  {f.label}
                  <span className={`text-xs ${on ? "text-bone/70" : "text-ink/50"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ul key={active} aria-live="polite" className="mt-12 grid gap-x-14 border-t border-ink/15 md:grid-cols-2">
          {visible.map((item, i) => (
            <li
              key={item.name}
              className="menu-in flex gap-4 border-b border-ink/15 py-6 sm:gap-5"
              style={{ "--i": Math.min(i, 10) } as React.CSSProperties}
            >
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt="" loading="lazy" className="size-[4.5rem] shrink-0 rounded-full object-cover shadow-[0_8px_18px_-8px_rgb(0_0_0/0.5)] sm:size-20" />
              ) : (
                <span aria-hidden="true" className="grid size-[4.5rem] shrink-0 place-items-center rounded-full border border-dashed border-ink/20 font-serif text-2xl italic text-clay/70 sm:size-20">
                  {item.name.charAt(0)}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-serif text-[1.3rem] leading-tight">{item.name}</h3>
                  <span aria-hidden="true" className="mb-1 flex-1 border-b border-dotted border-ink/30" />
                  <p className="shrink-0 font-medium tabular-nums">{formatPrice(item.price)}</p>
                </div>
                <p className="mt-1.5 text-[0.95rem] text-ink/75">{item.description}</p>
                {(active === "all" || item.tags?.length) && (
                  <p className="mt-2.5 flex flex-wrap gap-1.5 text-xs">
                    {active === "all" && <span className="rounded-full bg-ink/[0.06] px-2.5 py-1">{categoryLabel(item.category)}</span>}
                    {item.tags?.map((t) => (
                      <span key={t} className="rounded-full bg-clay/10 px-2.5 py-1 text-clay">
                        {t}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>

        {menu.note && <p className="mt-8 text-sm text-ink/60">{menu.note}</p>}
      </div>
    </section>
  );
}
