import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/cabinet',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
