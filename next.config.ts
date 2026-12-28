import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One address for Google: www forwards to shallavar.com
  async redirects() {
    return [
      // An old page that Google still remembers
      { source: "/services/dashboards", destination: "/services/web-development", permanent: true },
      // Where the brochure files were for its first hour
      { source: "/client/brochure/:file", destination: "/brochure/:file", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "www.shallavar.com" }], destination: "https://shallavar.com/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
