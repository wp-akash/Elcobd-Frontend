import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev badge sits where the WhatsApp button is. Errors are still shown.
  devIndicators: false,
  images: {
    qualities: [75, 85],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
