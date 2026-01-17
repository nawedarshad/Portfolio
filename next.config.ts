import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: '',   // needed if deploying under a subpath
  assetPrefix: '', // ensures assets load correctly

};

export default nextConfig;
