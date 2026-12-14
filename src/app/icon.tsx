// The browser-tab icon. Next.js renders it to a PNG at build time and adds the <link rel="icon"> tag.
import { monogram } from "@/lib/monogram";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return monogram(size.width, true);
}
