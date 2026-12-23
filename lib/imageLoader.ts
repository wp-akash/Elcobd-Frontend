import type { ImageLoaderProps } from "next/image";

/**
 * The static export has no image server, so Unsplash resizes its own photos.
 * Files in `public` are served as they are.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.startsWith("https://images.unsplash.com/")) return `${src}?w=${width}`;

  const url = new URL(src);
  const maxWidth = Number(url.searchParams.get("w")) || width;
  url.searchParams.set("w", String(Math.min(width, maxWidth)));
  url.searchParams.set("q", String(quality ?? 75));
  return url.href;
}
