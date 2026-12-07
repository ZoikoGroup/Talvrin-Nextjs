import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Request Access moved under /connect; many existing links still use the old URL.
      { source: "/request-access", destination: "/connect/request-access", permanent: true },
    ];
  },
};

export default nextConfig;
// next.config.js (CommonJS)
const nextConfig = { output: 'export', images: { unoptimized: true } };
module.exports = nextConfig;

// next.config.mjs
const nextConfig = { output: 'export', images: { unoptimized: true } };
export default nextConfig;