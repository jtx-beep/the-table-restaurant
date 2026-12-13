import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig, whatsappLink } from "@/data/siteConfig";
import { SocialLinks } from "./Brand";
import { Heading } from "./ui";

export function Contact() {
  const { contact, restaurant } = siteConfig;

  return (
    <section id="contact" className="section-space bg-bone">
      <div className="container-page">
        <Heading lines={contact.heading} />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          {/* Find us */}
          <div data-reveal className="flex flex-col rounded-[1.75rem] bg-tabletop p-7 text-bone sm:p-10">
            <p className="flex items-start gap-3 font-serif text-[1.65rem] leading-snug">
              <MapPin className="mt-1.5 size-5 shrink-0 text-palm" aria-hidden="true" />
              <span>
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </p>

            <ul className="mt-8 space-y-3">
              <li>
                <a href={`tel:${contact.phoneLink}`} className="flex min-h-11 items-center gap-3 hover:text-palm">
                  <Phone className="size-5 text-palm" aria-hidden="true" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center gap-3 break-all hover:text-palm">
                  <Mail className="size-5 shrink-0 text-palm" aria-hidden="true" />
                  {contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-bone/15 pt-8">
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#0b3b1f] hover:bg-[#3ee07b]">
                <MessageCircle className="size-5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a href={contact.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                <MapPin className="size-4" aria-hidden="true" />
                Open in Google Maps
              </a>
            </div>

            <div className="mt-auto pt-10">
              <p className="mb-3 text-sm text-bone/60">Follow {restaurant.name}</p>
              <SocialLinks />
            </div>
          </div>

          {/* Opening hours */}
          <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="rounded-[1.75rem] border border-ink/12 p-7 sm:p-10">
            <h3 className="font-serif text-[1.65rem]">Opening hours</h3>
            <dl className="mt-6">
              {contact.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-4 last:border-0">
                  <dt>{h.days}</dt>
                  <dd className={`tabular-nums ${h.time.toLowerCase() === "closed" ? "text-ink/50" : "font-medium"}`}>{h.time}</dd>
                </div>
              ))}
            </dl>
            <a href="#reservations" className="btn btn-ink mt-8 w-full sm:w-auto">
              {siteConfig.hero.secondaryButton.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
