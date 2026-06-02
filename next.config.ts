import type { NextConfig } from "next";

// Repo name — used as basePath because this is served from a GitHub Pages
// project site at https://<user>.github.io/Z.ai-portfolio/
const repo = "Z.ai-portfolio";
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: false,
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
};

export default nextConfig;
