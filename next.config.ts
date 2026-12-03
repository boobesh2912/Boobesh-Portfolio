import type { NextConfig } from "next";

/*
  Security headers. No full Content-Security-Policy yet: the Google tag and
  the inline structured data would need a nonce setup first. frame-ancestors
  alone stops other sites embedding this one.
*/
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  // Tailwind output is small; inlining it removes the render-blocking stylesheet request
  experimental: { inlineCss: true },
  // Backup for the Vercel domain setting: www always goes to the bare domain, same path
  async redirects() {
    return [
      { source: "/work/hiring-platform-social", destination: "/work/proof-social", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.boobesh.com" }],
        destination: "https://boobesh.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
