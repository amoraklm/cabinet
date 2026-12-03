
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cabinet",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
