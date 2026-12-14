// next/og needs TTF/OTF data. Google Fonts serves TTF when the request has no browser user agent; `text` trims the
// file to the glyphs an image uses. next/font already downloads from Google at build time, so this adds no new
// dependency on the network. Used by the link-preview card and the icons.
export async function googleFont(family: string, weight: number, text: string, italic = false) {
  const axes = italic ? `ital,wght@1,${weight}` : `wght@${weight}`;
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${axes}&text=${encodeURIComponent(text)}`)
  ).text();
  const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!src) throw new Error(`googleFont: no TTF for ${family} ${weight}${italic ? " italic" : ""}`);
  return {
    name: family,
    data: await (await fetch(src)).arrayBuffer(),
    weight: weight as 400 | 500 | 600 | 700,
    style: (italic ? "italic" : "normal") as "italic" | "normal",
  };
}
