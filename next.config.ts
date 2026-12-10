import type { NextConfig } from "next";

/* Coming-soon mode is decided when the site is built (see src/proxy.ts). After launch, /coming-soon (which search engines have
   already indexed) passes to the home page for good, and a few addresses people are likely to type go to the right page. */
const launched = process.env.COMING_SOON !== "1";

const nextConfig: NextConfig = {
  async redirects() {
    if (!launched) return [];
    return [
      { source: "/coming-soon", destination: "/", permanent: true },
      { source: "/membership", destination: "/pricing", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-of-services", permanent: true },
      { source: "/terms-of-service", destination: "/terms-of-services", permanent: true },
    ];
  },
  async headers() {
    return [
      // the project's own vercel.app address serves the same site: keep that copy out of search
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
