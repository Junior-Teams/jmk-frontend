import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const publicPath = (src: string) => join(process.cwd(), "public", src);

// A missing asset renders a placeholder naming its path instead of a broken image.
export function publicFileExists(src: string) {
  return existsSync(publicPath(src));
}

const LOGO_EXTENSIONS = [".svg", ".png", ".webp"];

/** Finds `name.svg|png|webp` for a logo path given with any of those extensions. */
export function resolveLogo(src: string) {
  const base = src.replace(/\.(svg|png|webp)$/i, "");
  for (const ext of LOGO_EXTENSIONS) {
    if (publicFileExists(base + ext)) return base + ext;
  }
  return null;
}

/** Width ÷ height of an SVG or PNG in /public; 1 when it can't be read. */
export function imageAspectRatio(src: string) {
  try {
    if (src.endsWith(".svg")) {
      const svg = readFileSync(publicPath(src), "utf8").slice(0, 2000);
      const viewBox = svg.match(/viewBox=["']\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
      if (viewBox) return Number(viewBox[1]) / Number(viewBox[2]);
      const w = svg.match(/<svg[^>]*\swidth=["']([\d.]+)/);
      const h = svg.match(/<svg[^>]*\sheight=["']([\d.]+)/);
      if (w && h) return Number(w[1]) / Number(h[1]);
    }
    if (src.endsWith(".png")) {
      const header = readFileSync(publicPath(src)).subarray(16, 24);
      return header.readUInt32BE(0) / header.readUInt32BE(4);
    }
  } catch {
    // fall through to square
  }
  return 1;
}
