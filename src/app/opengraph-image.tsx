// The link-preview card (LinkedIn, iMessage, Slack, X). Next.js renders it at build time and points every page's
// og:image / twitter:image at it. It is the site's first screen at 1200x630: the night photo with the hero's tint and
// bottom fade, the glass nav pill, the name in the italic serif and the four links under it, all at the sizes and
// places the page gives them at that width. Name, email and links come from siteConfig, so the card follows the data.
//
// Satori cannot blur what lies behind an element (backdrop-filter), so the card is built in three layers that share
// one layout: the scene; the scene blurred like the glass (28px, saturate 115%) and kept only inside the glass shapes
// (a mask render of the same layout); then the glass tint, hairlines, text and the cream email chip on top.
// Satori draws PNG, which a photo makes about 1.3MB (some apps, WhatsApp among them, then skip the preview), so the
// result is sent as JPEG.
// Note: next/og (Satori) ignores the `inset` shorthand, so layers use top/left with explicit sizes.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { CSSProperties, ReactNode } from "react";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { siteConfig } from "@/data/portfolio";
import { googleFont } from "@/lib/google-font";

export const alt = `${siteConfig.name}, ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

// globals.css tokens and values at a 1200x630 viewport
const TEXT = "#ecebe9";
const TEXT_2 = "#9b9996";
const ACCENT = "#f3efea";
const ACCENT_INK = "#1d1c1b";
const GLASS_FILL = "rgba(18, 17, 16, 0.3)";
const GLASS_EDGES = "inset 0 1px 0 rgba(255, 255, 255, 0.09), inset 0 0 0 1px rgba(255, 255, 255, 0.07)";
const GLASS_SHADOW = `0 10px 30px -12px rgba(0, 0, 0, 0.5), ${GLASS_EDGES}`;
const SOLID_SHADOW = "0 8px 24px -8px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.6)";
const NAV = ["Experience", "Projects", "Education"];

// The hero's photo layer runs 42vh below the first screen (.scene), so its crop, tint and fade are laid out on that
// taller box and the card shows its top.
const SCENE_H = Math.round(size.height * 1.42);
const sceneLayer = { position: "absolute", top: 0, left: 0, width: size.width, height: SCENE_H, display: "flex" } as const;
const screen = { position: "absolute", top: 0, left: 0, width: size.width, height: size.height, display: "flex" } as const;

/** scene: the photo and its shades; mask: the glass shapes in white; ui: everything drawn over the glass. */
type Layer = "scene" | "mask" | "ui";

function Glass({ layer, style, children }: { layer: Layer; style: CSSProperties; children: ReactNode }) {
  const look: CSSProperties =
    layer === "mask" ? { background: "#fff" } : layer === "ui" ? { background: GLASS_FILL, boxShadow: GLASS_SHADOW } : {};
  return <div style={{ display: "flex", alignItems: "center", borderRadius: 999, ...style, ...look }}>{children}</div>;
}

function Card({ layer, photo }: { layer: Layer; photo: string }) {
  // in the mask, text and icons keep their place but draw nothing
  const ink = (color: string) => (layer === "ui" ? color : "transparent");
  const chip: CSSProperties = { height: 42, padding: "0 18px", gap: 8, fontFamily: "Inter", fontSize: 14, fontWeight: 500, color: ink(TEXT) };
  const icon = (color: string) => ({ width: 14, height: 14, strokeWidth: 2, color: ink(color) });
  const links = [
    { label: "GitHub", Icon: GitHubIcon },
    { label: "LinkedIn", Icon: LinkedInIcon },
    { label: "Instagram", Icon: InstagramIcon },
  ];

  return (
    <div style={{ position: "relative", display: "flex", width: "100%", height: "100%", background: layer === "scene" ? "#000" : "transparent" }}>
      {layer === "scene" && (
        <>
          <img src={photo} alt="" width={size.width} height={SCENE_H} style={{ ...sceneLayer, objectFit: "cover", objectPosition: "center 45%" }} />
          {/* .scene .tint: a soft shade behind the name, then the scrim that darkens the lower half */}
          <div
            style={{
              ...sceneLayer,
              backgroundImage: `radial-gradient(46% 34% at 50% ${size.height / 2}px, rgba(0,0,0,0.42), rgba(0,0,0,0) 100%), linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.66) 68%, rgba(0,0,0,0.66) 100%)`,
            }}
          />
          {/* .scene's mask fades the photo into the black page; over black that is the same as a rising black wash */}
          <div
            style={{
              ...sceneLayer,
              backgroundImage:
                "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.15) 64%, rgba(0,0,0,0.5) 78%, rgba(0,0,0,0.82) 90%, #000 100%)",
            }}
          />
        </>
      )}

      {layer !== "scene" && (
        <>
          {/* .nav: a glass pill 16px from the top, centred; links 38px tall, 15px side padding, 2px apart */}
          <div style={{ ...screen, height: 62, paddingTop: 16, justifyContent: "center" }}>
            <Glass layer={layer} style={{ height: 46, padding: 4, gap: 2 }}>
              {NAV.map((label) => (
                <div
                  key={label}
                  style={{ display: "flex", alignItems: "center", height: 38, padding: "0 15px", fontFamily: "Inter", fontSize: 14, fontWeight: 500, color: ink(TEXT_2) }}
                >
                  {label}
                </div>
              ))}
            </Glass>
          </div>

          {/* .hero / .copy-hero: name and links centred between 96px paddings, 40px apart at this height */}
          <div style={{ ...screen, flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "96px 0", gap: 40 }}>
            <div
              style={{
                display: "flex", fontFamily: "DM Serif Display", fontStyle: "italic", fontWeight: 400, fontSize: 144, lineHeight: 1,
                letterSpacing: "-0.01em", color: ink(TEXT), textShadow: layer === "ui" ? "0 1px 2px rgba(0,0,0,0.2)" : "none",
              }}
            >
              {siteConfig.name}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <div
                style={{
                  display: "flex", alignItems: "center", borderRadius: 999, ...chip, fontWeight: 600, color: ink(ACCENT_INK),
                  ...(layer === "ui" ? { background: ACCENT, boxShadow: SOLID_SHADOW } : {}),
                }}
              >
                <MailIcon {...icon(ACCENT_INK)} />
                {siteConfig.email}
              </div>
              {links.map(({ label, Icon }) => (
                <Glass key={label} layer={layer} style={chip}>
                  <Icon {...icon(TEXT_2)} />
                  {label}
                </Glass>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default async function OpengraphImage() {
  const photo = `data:image/jpeg;base64,${(await readFile(join(process.cwd(), "public/hero-night.jpg"))).toString("base64")}`;
  const fonts = await Promise.all([
    googleFont("DM Serif Display", 400, siteConfig.name, true),
    googleFont("Inter", 500, NAV.join("") + "GitHubLinkedInInstagram"),
    googleFont("Inter", 600, siteConfig.email),
  ]);
  const draw = async (layer: Layer) =>
    Buffer.from(await new ImageResponse(<Card layer={layer} photo={photo} />, { ...size, fonts }).arrayBuffer());

  const [scene, mask, ui] = await Promise.all([draw("scene"), draw("mask"), draw("ui")]);
  // the glass: the scene blurred and saturated as backdrop-filter does, kept only inside the glass shapes
  const frosted = await sharp(scene)
    .blur(28)
    .modulate({ saturation: 1.15 })
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
  const jpeg = await sharp(scene)
    .composite([{ input: frosted }, { input: ui }])
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": contentType } });
}
