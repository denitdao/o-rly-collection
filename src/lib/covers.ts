import type { ImageLoader } from "next/image";

// Must match THUMB_WIDTHS in scripts/build-assets.ts.
const THUMB_WIDTHS = [400, 800] as const;

/** next/image loader for cover files: serves the pre-built WebP thumbnail that covers the requested width. */
export const coverLoader: ImageLoader = ({ src, width }) => {
  const size = THUMB_WIDTHS.find((w) => w >= width) ?? 800;
  return `/thumbs/${size}/${src.replace(/\.[^.]+$/, ".webp")}`;
};
