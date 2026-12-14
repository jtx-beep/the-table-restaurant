import { Clock } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Heading } from "./ui";

export function Offers() {
  const { offers } = siteConfig;

  return (
    <section id="offers" className="section-space bg-tabletop text-bone">
      <div className="container-page">
        <Heading lines={offers.heading} tone="light" />
        <p data-reveal className="mt-4 max-w-md text-bone/70">
          {offers.intro}
        </p>

        <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {offers.items.map((offer) => (
            <li key={offer.title} data-reveal className="group flex flex-col overflow-hidden rounded-[1.5rem] bg-bone text-ink">
              <div className="relative aspect-[16/11] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={offer.image}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-[scale] duration-700 ease-soft group-hover:scale-105"
                />
                {offers.sampleLabel && (
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-bone px-3 py-1.5 text-xs font-semibold text-ink shadow">
                    <span className="size-1.5 rounded-full bg-palm" aria-hidden="true" />
                    {offers.sampleLabel}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-[1.65rem] leading-tight">{offer.title}</h3>
                <p className="mt-2 text-ink/75">{offer.description}</p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-6">
                  <p className="font-serif text-2xl text-clay">{offer.price}</p>
                  <p className="flex items-center gap-1.5 text-sm text-ink/65">
                    <Clock className="size-4" aria-hidden="true" />
                    {offer.when}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
