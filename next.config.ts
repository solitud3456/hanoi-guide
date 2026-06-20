import type { NextConfig } from "next";

/**
 * When DEPLOY_TARGET=pages (set by the GitHub Pages workflow), build a fully
 * static export served from the repo subpath (https://<user>.github.io/hanoi-guide/).
 * Local dev and normal builds are unaffected.
 */
const isPages = process.env.DEPLOY_TARGET === "pages";
const repo = "hanoi-guide";

const nextConfig: NextConfig = isPages
  ? {
      output: "export",
      basePath: `/${repo}`,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
