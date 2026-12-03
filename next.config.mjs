/** @type {import('next').NextConfig} */

// Security headers sent on every response. No CSP yet: Next inlines
// bootstrap scripts, so a strict CSP needs nonces and is a separate change.
const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000"
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()"
  }
]

// Files in public/ keep their names between deploys, so cache them for a
// week and revalidate after that. Hashed /_next/static files are already
// cached for a year by Next.
const publicCache = {
  key: "Cache-Control",
  value: "public, max-age=604800, stale-while-revalidate=86400"
}

const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [50, 75],
    minimumCacheTTL: 2678400
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source:
          "/:dir(activity|assets|cad|draco|figures|gallery|icons|logos|models|outreach|robot|season|team|worlds)/:path*",
        headers: [publicCache]
      },
      {
        source: "/:file(favicon.png|icon-48.png|apple-touch-icon.png)",
        headers: [publicCache]
      }
    ]
  }
}

export default nextConfig
