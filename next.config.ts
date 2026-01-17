import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',   // 👈 replaces `next export`
  basePath: '/portfolio',   // needed if deploying under a subpath
  assetPrefix: '/portfolio/', // ensures assets load correctly

};

export default nextConfig;
