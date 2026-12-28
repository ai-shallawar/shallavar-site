import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One address for Google: www forwards to shallavar.com
  async redirects() {
    return [
      // An old page that Google still remembers
      { source: "/services/dashboards", destination: "/services/web-development", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "www.shallavar.com" }], destination: "https://shallavar.com/:path*", permanent: true },
    ];
  },
  // The brochure is kept in the dashboard (shallavar-hq), which also sends it. Its page loads the PDF and picture from /client/brochure.
  async rewrites() {
    return [
      { source: "/brochure", destination: "https://hq.shallavar.com/brochure" },
      { source: "/client/brochure/:file", destination: "https://hq.shallavar.com/client/brochure/:file" },
    ];
  },
};

export default nextConfig;
