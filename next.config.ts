import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: `npm run build` writes plain files to ./out, served by Nginx on the Hostinger VPS
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
