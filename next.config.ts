import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import path from "node:path";

// Origin of the Go backend the browser calls (same fallback as app/lib/api.ts).
const API_ORIGIN = new URL(
  process.env.NEXT_PUBLIC_API_URL || "https://gogobackend-production.up.railway.app"
).origin;

// Content-Security-Policy, built from what the site actually loads. Shipped as
// Report-Only for now: violations show up in the browser console but nothing
// is blocked. Review those reports before switching to enforcing.
const csp = [
  "default-src 'self'",
  // 'unsafe-inline': Next's App Router inline bootstrap scripts and the GA
  // inline gtag snippet. 'unsafe-eval' is only needed by `next dev`.
  [
    "script-src 'self' 'unsafe-inline'",
    process.env.NODE_ENV === "development" ? "'unsafe-eval'" : "",
    "https://www.googletagmanager.com", // GA4 (only after cookie consent)
    "https://accounts.google.com/gsi/client", // Sign in with Google
    "https://static.cloudflareinsights.com", // Cloudflare Web Analytics, if enabled on the zone
  ]
    .filter(Boolean)
    .join(" "),
  "style-src 'self' 'unsafe-inline' https://accounts.google.com/gsi/style",
  [
    "img-src 'self' data: blob:",
    API_ORIGIN,
    "https://res.cloudinary.com", // tracker partner logos
    "https://api.olamaps.io", // map sprites
    "https://tile.openstreetmap.org", // map fallback tiles
    "https://www.googletagmanager.com",
    "https://*.google-analytics.com",
  ].join(" "),
  "font-src 'self' data:", // next/font self-hosts Geist at build time
  "media-src 'self'",
  [
    "connect-src 'self'",
    API_ORIGIN,
    "https://api.olamaps.io", // autocomplete, directions, vector tiles, glyphs
    "https://tile.openstreetmap.org",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://analytics.google.com", // the wildcard above does not match the apex host
    "https://stats.g.doubleclick.net",
    "https://*.googletagmanager.com",
    "https://accounts.google.com/gsi/",
    "https://cloudflareinsights.com",
  ].join(" "),
  "frame-src https://accounts.google.com/gsi/",
  "worker-src 'self' blob:", // maplibre-gl web workers
  "child-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// KEEP IN SYNC with public/_headers, which applies these same values to static
// files (Cloudflare serves those without running the Worker).
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // geolocation is allowed for this origin only: /ambulance (NearbyHospitals)
  // asks for the user's location. Camera and microphone are not used anywhere.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
  { key: "Content-Security-Policy-Report-Only", value: csp },
];

const nextConfig: NextConfig = {
  // Pin the workspace root to this project. A stray package-lock.json under the
  // user's home dir otherwise makes Next infer the wrong root, which mislocates
  // the dev chunk paths (main-app.js 404s -> no client hydration).
  outputFileTracingRoot: path.resolve(__dirname),
  poweredByHeader: false,
  images: {
    // Cloudflare Workers has no Vercel image optimizer; serve images as-is.
    unoptimized: true,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;

// Makes Cloudflare bindings/context available during `next dev`.
initOpenNextCloudflareForDev();
