import type { NextConfig } from "next";

// PREVIEW_EXPORT=1 (set by scripts/build-preview.mjs) builds a static copy for previews.
const preview = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(preview ? { output: "export" as const, images: { unoptimized: true }, trailingSlash: false } : {}),
};

export default nextConfig;
