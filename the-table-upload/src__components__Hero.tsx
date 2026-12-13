import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

// Position, size and scroll-turn of each plate on the tabletop.
const layout = [
  { pos: "left-[4%] top-[14%] w-[62%]", turn: "28deg" },
  { pos: "right-[3%] top-[3%] w-[40%]", turn: "-40deg" },
  { pos: "right-[7%] bottom-[5%] w-[36%]", turn: "34deg" },
];

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section id="top" className="relative overflow-hidden pt-[4.5rem]">
      <div className="container-page grid items-center gap-8 pb-16 pt-5 lg:gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-24 lg:pt-16">
        <div>
          <p className="hero-rise text-sm font-medium text-ink/70" style={{ "--d": 0 } as React.CSSProperties}>
            {hero.kicker}
          </p>
          <h1 className="display mt-5 text-[clamp(2.9rem,7.4vw,5rem)]">
            <span className="hero-rise block" style={{ "--d": 1 } as React.CSSProperties}>
              {hero.headline[0]}
            </span>
            <span className="hero-rise block italic text-clay" style={{ "--d": 2 } as React.CSSProperties}>
              {hero.headline[1]}
            </span>
          </h1>
          <p className="hero-rise mt-7 max-w-[34rem] text-lg text-ink/80" style={{ "--d": 3 } as React.CSSProperties}>
            {hero.intro}
          </p>
          <div className="hero-rise mt-9 flex flex-wrap gap-3" style={{ "--d": 4 } as React.CSSProperties}>
            <a href={hero.primaryButton.href} className="btn btn-ink">
              {hero.primaryButton.label}
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href={hero.secondaryButton.href} className="btn btn-outline">
              {hero.secondaryButton.label}
            </a>
          </div>
        </div>

        {/* The tabletop: overhead dishes as round plates, turning gently as the page scrolls. */}
        <figure className="order-first lg:order-none">
          <div
            data-progress="page"
            className="relative aspect-[1/0.8] overflow-hidden sm:aspect-[1/0.92] rounded-[2rem] bg-tabletop"
            style={{
              backgroundImage:
                "repeating-linear-gradient(97deg, rgb(255 255 255 / 0.025) 0 2px, transparent 2px 38px), radial-gradient(120% 80% at 30% 20%, rgb(255 255 255 / 0.07), transparent 60%)",
            }}
          >
            {hero.plates.slice(0, 3).map((plate, i) => (
              <div key={plate.src} className={`plate-in absolute ${layout[i].pos}`} style={{ "--d": i } as React.CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={plate.src}
                  alt={plate.alt}
                  className="plate aspect-square w-full object-cover"
                  style={{ "--turn": layout[i].turn } as React.CSSProperties}
                  fetchPriority={i === 0 ? "high" : "auto"}
                />
              </div>
            ))}
            <span className="hero-rise absolute bottom-[7%] left-[6%] grid size-24 rotate-[-10deg] place-items-center rounded-full bg-clay p-3 text-center font-serif text-[0.95rem] italic leading-tight text-bone shadow-lg sm:size-28 sm:text-lg" style={{ "--d": 5 } as React.CSSProperties}>
              made for sharing
            </span>
          </div>
          <figcaption className="mt-2 text-right text-xs text-ink/55">Sample photography for this demo</figcaption>
        </figure>
      </div>
    </section>
  );
}
