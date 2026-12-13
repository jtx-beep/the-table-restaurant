import { siteConfig } from "@/data/siteConfig";
import { Logo, SocialLinks } from "./Brand";

export function Footer() {
  const { restaurant, contact, nav, demo } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-tabletop pb-24 pt-16 text-bone sm:pb-10">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-bone/70">{restaurant.description}</p>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm text-bone/55">Explore</h2>
            <ul className="mt-4 grid gap-1">
              {[...nav, { label: "Reservations", href: "#reservations" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-10 items-center hover:text-palm">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm text-bone/55">Visit</h2>
            <address className="mt-4 not-italic leading-relaxed text-bone/85">
              {contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-4 grid gap-1">
              <a href={`tel:${contact.phoneLink}`} className="hover:text-palm">
                {contact.phoneDisplay}
              </a>
              <a href={`mailto:${contact.email}`} className="break-all hover:text-palm">
                {contact.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-bone/15 pt-6 text-sm text-bone/55 sm:flex-row sm:justify-between">
          <p>
            © {year} {restaurant.name}. All rights reserved.
          </p>
          {demo.showLabel && <p>{demo.labelDetail}</p>}
        </div>
      </div>
    </footer>
  );
}
