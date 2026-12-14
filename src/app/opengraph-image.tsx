// The link-preview card (LinkedIn, iMessage, Slack, X). Next.js renders it at build time and points every page's
// og:image / twitter:image at it. It is the hero's first screen at 1200x630: the night photo with the same tint and
// bottom fade, and the name centred in the hero's italic serif. The links and nav are left out, since nothing in a
// preview can be clicked. The name comes from siteConfig, so the card follows the data.
// Satori draws a PNG, which a photo makes about 1.3MB (some apps, WhatsApp among them, then skip the preview);
// it is re-encoded as JPEG, about a fifth of that with no visible change.
// Note: next/og (Satori) ignores the `inset` shorthand, so layers use top/left with explicit sizes.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { siteConfig } from "@/data/portfolio";
import { googleFont } from "@/lib/google-font";

export const alt = `${siteConfig.name}, ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

// The hero's photo layer runs 42vh below the first screen (globals.css .scene), so its crop, tint and fade are laid
// out on that taller box and the card shows its top.
const SCENE_H = Math.round(size.height * 1.42);
const layer = { position: "absolute", top: 0, left: 0, width: size.width, height: SCENE_H, display: "flex" } as const;

export default async function OpengraphImage() {
  const photo = `data:image/jpeg;base64,${(await readFile(join(process.cwd(), "public/hero-night.jpg"))).toString("base64")}`;
  const fonts = [await googleFont("DM Serif Display", 400, siteConfig.name, true)];

  const png = await new ImageResponse(
    (
      <div style={{ position: "relative", display: "flex", width: "100%", height: "100%", background: "#000000" }}>
        <img
          src={photo}
          alt=""
          width={size.width}
          height={SCENE_H}
          style={{ ...layer, objectFit: "cover", objectPosition: "center 45%" }}
        />
        {/* .scene .tint: a soft shade behind the name, then the scrim that darkens the lower half */}
        <div
          style={{
            ...layer,
            backgroundImage: `radial-gradient(46% 34% at 50% ${size.height / 2}px, rgba(0,0,0,0.42), rgba(0,0,0,0) 100%), linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.66) 68%, rgba(0,0,0,0.66) 100%)`,
          }}
        />
        {/* .scene's mask fades the photo into the black page; over black that is the same as a rising black wash */}
        <div
          style={{
            ...layer,
            backgroundImage:
              "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.15) 64%, rgba(0,0,0,0.5) 78%, rgba(0,0,0,0.82) 90%, #000 100%)",
          }}
        />
        {/* the hero name: 12vw at this width, line height 1, centred on the screen */}
        <div
          style={{
            position: "absolute", top: 0, left: 0, width: size.width, height: size.height, display: "flex",
            alignItems: "center", justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex", fontFamily: "DM Serif Display", fontStyle: "italic", fontWeight: 400, fontSize: 144,
              lineHeight: 1, letterSpacing: "-0.01em", color: "#ecebe9", textShadow: "0 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            {siteConfig.name}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  ).arrayBuffer();

  const jpeg = await sharp(Buffer.from(png)).jpeg({ quality: 85, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": contentType } });
}
