import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Lexend, Newsreader } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { DemoLabel } from "@/components/DemoLabel";
import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend", display: "swap" });

const hide = siteConfig.seo.hideFromSearchEngines;

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  robots: hide ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: siteConfig.branding.colors.background };

// Branding colours from siteConfig become CSS variables the whole site uses.
const { colors } = siteConfig.branding;
const brandVars = {
  "--brand-background": colors.background,
  "--brand-surface": colors.surface,
  "--brand-text": colors.text,
  "--brand-accent": colors.accent,
  "--brand-highlight": colors.highlight,
  "--brand-dark": colors.dark,
} as React.CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${newsreader.variable} ${lexend.variable}`} style={brandVars}>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only z-[60] rounded bg-ink px-4 py-2 text-bone focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <DemoLabel />
        {/* Turns on scroll-reveal styles only when JavaScript runs, so content is never hidden without it */}
        <Script id="motion-flag" strategy="beforeInteractive">{"document.documentElement.classList.add('motion')"}</Script>
        <Motion />
      </body>
    </html>
  );
}
