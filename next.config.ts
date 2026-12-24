import type { NextConfig } from "next";

/* Sent with every response. The CSP deliberately does not restrict script
   sources: Google Tag Manager can load tags that are configured outside this
   code, and a strict list would silently break them. */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value:
      "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'",
  },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // the old /services overview page was removed – send old links to the Services section on the home page
      { source: "/services", destination: "/#service", permanent: false },
    ];
  },
};

export default nextConfig;
