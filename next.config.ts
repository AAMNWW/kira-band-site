import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"], // WebP only: AVIF decodes much slower and caused hitches while scrolling
    qualities: [75, 90],
  },
  poweredByHeader: false,
};

export default nextConfig;
