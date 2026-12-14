// The browser-tab icon. Next.js renders it to a PNG at build time and adds the <link rel="icon"> tag.
import { monogram } from "@/lib/monogram";

// 96px: Google shows a site's icon in search results only when its size is a multiple of 48px
export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return monogram(size.width, true);
}
