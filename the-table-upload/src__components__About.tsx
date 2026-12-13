import { siteConfig } from "@/data/siteConfig";
import { Heading } from "./ui";

export function About() {
  const { about } = siteConfig;
  const [tall, wide] = about.images;

  return (
    <section id="about" className="section-space border-t border-ink/10">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
        <div className="relative order-2 pb-16 lg:order-1 lg:pb-24">
          {tall && (
            // eslint-disable-next-line @next/next/no-img-element
            <img data-reveal src={tall.src} alt={tall.alt} loading="lazy" className="aspect-[4/5] w-[78%] rounded-[1.5rem] object-cover" />
          )}
          {wide && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              data-reveal
              src={wide.src}
              alt={wide.alt}
              loading="lazy"
              style={{ "--i": 2 } as React.CSSProperties}
              className="absolute bottom-0 right-0 aspect-[4/3] w-[58%] rounded-[1.25rem] border-[6px] border-linen object-cover"
            />
          )}
        </div>

        <div className="order-1 lg:order-2">
          <Heading lines={about.heading} />
          <p data-reveal className="mt-7 max-w-xl font-serif text-[1.25rem] leading-snug sm:text-[1.4rem]">
            {about.intro}
          </p>
          <div data-stagger className="mt-6 max-w-xl space-y-4 text-ink/80">
            {about.story.map((p) => (
              <p key={p.slice(0, 24)} data-reveal>
                {p}
              </p>
            ))}
          </div>

          <div data-reveal className="mt-10 max-w-xl border-t border-ink/15 pt-8">
            <h3 className="font-serif text-2xl">{about.atmosphere.heading}</h3>
            <p className="mt-3 text-ink/80">{about.atmosphere.text}</p>
            <dl className="mt-7 grid grid-cols-3 gap-4">
              {about.atmosphere.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-sm text-ink/60">{f.label}</dt>
                  <dd className="mt-1 font-serif text-xl text-clay">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
