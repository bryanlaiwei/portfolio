// The "BW" monogram behind the favicon and the home-screen icon: the section headings' face (Inter Tight bold, the same
// tight tracking) in the site's cream on its dark tile.
import { ImageResponse } from "next/og";
import { googleFont } from "@/lib/google-font";

const LETTERS = "BW";

/** `rounded` gives the browser-tab icon its own corners; iOS rounds the home-screen icon itself, so that one is square. */
export async function monogram(px: number, rounded: boolean) {
  const font = await googleFont("Inter Tight", 700, LETTERS);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#161617",
          borderRadius: rounded ? px * 0.22 : 0,
          color: "#f3efea",
          fontFamily: "Inter Tight",
          fontWeight: 700,
          fontSize: px * 0.5,
          letterSpacing: "-0.06em",
          lineHeight: 1,
          paddingRight: px * 0.03,
        }}
      >
        {LETTERS}
      </div>
    ),
    { width: px, height: px, fonts: [font] },
  );
}
