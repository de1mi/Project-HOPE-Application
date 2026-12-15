import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isPages ? "/Project-Hope-Application-Prototype" : "",
  assetPrefix: isPages ? "/Project-Hope-Application-Prototype/" : "",
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
