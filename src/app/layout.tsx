import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Inter, Inter_Tight } from "next/font/google";
import { siteConfig } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-inter-tight", display: "swap" });
// the name in the hero: a high-contrast italic serif
const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-name", display: "swap" });

// The description is the grey line under the title in search results (and under the title in link previews).
const description = "University of Waterloo Computer Science student and software developer.";

// The link preview (LinkedIn, iMessage, Slack, X) reads openGraph/twitter. Its image is drawn by
// src/app/opengraph-image.tsx, which Next.js picks up by file name; metadataBase turns that path into the full https
// address crawlers need.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.name,
  description,
  alternates: { canonical: "/" },
  openGraph: { title: siteConfig.name, description, url: "/", siteName: siteConfig.name, type: "website" },
  twitter: { card: "summary_large_image", title: siteConfig.name, description },
};

// Tells search engines the site's name ("Bryan Wei" rather than the bare domain above the result) and whose site it is.
const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
    {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
      sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.x, siteConfig.instagram],
    },
  ],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before the first paint: marks that scripts run, so the scroll-reveal pieces start hidden instead of flashing in
// and then hiding (globals.css shows them anyway if the page script never starts).
const revealScript = `document.documentElement.classList.add("js");`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${dmSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        {/* start the hero photo with the page instead of after the stylesheet, so the first screen is not black for long */}
        <link rel="preload" as="image" type="image/avif" href="/hero-night.avif" fetchPriority="high" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
