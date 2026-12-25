import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: process.env.BUILD_TARGET === "pages",
};

export default nextConfig;
