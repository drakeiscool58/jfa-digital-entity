import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/jfa-digital-entity",
  assetPrefix: "/jfa-digital-entity/",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
