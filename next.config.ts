import type { NextConfig } from "next";

const basePath = process.env.PAGES_BASE_PATH ?? "";
const config: NextConfig = {
  basePath,
  ...(basePath ? { output: "export", trailingSlash: true } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  devIndicators: false,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
};

export default config;
