import { siteConfig, type SocialPlatform } from "@/data/siteConfig";

/** Original mark: a spoon and fork standing on a table, inside an open circle. */
export function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <path d="M9.4 34.5A17 17 0 1 1 38.6 34.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* spoon */}
      <ellipse cx="19" cy="16.5" rx="3.6" ry="5.4" fill="currentColor" />
      <path d="M19 21v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {/* fork */}
      <path d="M26 11v5.2a3 3 0 0 0 3 3 3 3 0 0 0 3-3V11M29 11v6.5M29 19v14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {/* table */}
      <path d="M11 34h26" stroke="var(--color-clay)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M15 34v5.5M33 34v5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ tone = "ink" }: { tone?: "ink" | "light" }) {
  const { name, descriptor } = siteConfig.restaurant;
  const custom = siteConfig.branding.logo.imagePath;
  const color = tone === "light" ? "text-bone" : "text-ink";

  if (custom) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={custom} alt={name} className="h-11 w-auto" />;
  }

  return (
    <span className={`flex items-center gap-3 ${color}`}>
      <LogoMark className="size-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] tracking-[0.14em]">{name}</span>
        <span className="mt-1 text-[0.7rem] tracking-[0.08em] opacity-70">{descriptor}</span>
      </span>
    </span>
  );
}

const paths: Record<SocialPlatform, React.ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" fill="none" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" fill="none" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </>
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M13.5 21v-7.2h2.4l.4-2.9h-2.8V9.1c0-.8.3-1.4 1.4-1.4h1.5V5.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.6 1.3-3.6 3.7v2.2H8.2v2.9h2.4V21h2.9Z"
    />
  ),
  tiktok: (
    <path
      fill="currentColor"
      d="M16.2 3c.3 2.3 1.7 3.8 4 4v3.1c-1.5.1-2.8-.4-4-1.2v6.1a5.6 5.6 0 1 1-5.6-5.6l.8.1v3.2a2.5 2.5 0 1 0 1.8 2.3V3h3Z"
    />
  ),
  x: <path d="M4 4l16 16M20 4 4 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />,
};

export function SocialIcon({ platform, className = "size-5" }: { platform: SocialPlatform; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {paths[platform]}
    </svg>
  );
}

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {siteConfig.social.map((s) => (
        <li key={s.platform}>
          <a
            href={s.url}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className="grid size-11 place-items-center rounded-full border border-current/25 transition-colors hover:border-current hover:bg-current/10"
          >
            <SocialIcon platform={s.platform} />
          </a>
        </li>
      ))}
    </ul>
  );
}
