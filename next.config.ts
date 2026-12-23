import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static. Cloudflare serves the `out` folder (see wrangler.jsonc).
  output: "export",
  // The dev badge sits where the WhatsApp button is. Errors are still shown.
  devIndicators: false,
  images: {
    qualities: [75, 85],
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
  },
};

export default nextConfig;
