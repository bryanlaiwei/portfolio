// The link-preview card (LinkedIn, iMessage, Slack, X). Next.js renders it to a PNG at build time and points every
// page's og:image / twitter:image at it. It mirrors the light hero: day photo, side wash and bottom fade, name in the
// hero's type. Name, role and address come from siteConfig, so the card follows the data.
// Note: next/og (Satori) ignores the `inset` shorthand, so layers use top/left with explicit sizes.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/portfolio";

export const alt = `${siteConfig.name}, ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// next/og needs TTF/OTF data. Google Fonts serves TTF when the request has no browser user agent; `text` trims the
// file to the glyphs the card uses. next/font already downloads from Google at build time, so this adds no new
// dependency on the network.
async function googleFont(family: string, weight: number, text: string) {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`)
  ).text();
  const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!src) throw new Error(`opengraph-image: no TTF for ${family} ${weight}`);
  return { name: family, data: await (await fetch(src)).arrayBuffer(), weight: weight as 500 | 700, style: "normal" as const };
}

export default async function OpengraphImage() {
  const host = new URL(siteConfig.url).host;
  const photo = `data:image/jpeg;base64,${(await readFile(join(process.cwd(), "public/hero-day.jpg"))).toString("base64")}`;
  const fonts = await Promise.all([
    googleFont("Inter Tight", 700, siteConfig.name),
    googleFont("Inter", 500, siteConfig.role),
    googleFont("Geist Mono", 500, host),
  ]);

  // Light theme tokens from globals.css: --text #1d1d1f, --on-photo-muted, --scrim, --scrim-side.
  return new ImageResponse(
    (
      <div style={{ position: "relative", display: "flex", width: "100%", height: "100%", background: "#f5f5f7" }}>
        <img
          src={photo}
          alt=""
          width={size.width}
          height={size.height}
          style={{ position: "absolute", top: 0, left: 0, objectFit: "cover", objectPosition: "center 45%", filter: "saturate(1.08) contrast(1.04)" }}
        />
        <div
          style={{
            position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex",
            backgroundImage:
              "linear-gradient(90deg, rgba(245,245,247,0.22) 0%, rgba(245,245,247,0) 64%), linear-gradient(180deg, rgba(245,245,247,0) 0%, rgba(245,245,247,0) 50%, rgba(245,245,247,0.84) 82%, rgba(245,245,247,0.84) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute", left: 80, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center",
            gap: 18, paddingBottom: 110, textShadow: "0 1px 2px rgba(255,255,255,0.3)",
          }}
        >
          <div style={{ display: "flex", fontFamily: "Inter Tight", fontWeight: 700, fontSize: 132, lineHeight: 0.94, letterSpacing: "-0.05em", color: "#1d1d1f" }}>
            {siteConfig.name}
          </div>
          <div style={{ display: "flex", fontFamily: "Inter", fontWeight: 500, fontSize: 30, letterSpacing: "-0.015em", color: "rgba(29,29,31,0.72)" }}>
            {siteConfig.role}
          </div>
        </div>
        <div style={{ position: "absolute", left: 80, bottom: 52, display: "flex", fontFamily: "Geist Mono", fontWeight: 500, fontSize: 22, color: "rgba(29,29,31,0.72)" }}>
          {host}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
