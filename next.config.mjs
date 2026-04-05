/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for traditional hosting
  output: 'export',
  
  // Trailing slash for better compatibility
  trailingSlash: true,
  
  // Image optimization (unoptimized for static export)
  images: {
    unoptimized: true,
  },

  // Compression for faster loading
  compress: true,

  // Optimize production builds
  swcMinify: true,

  // Enable React strict mode for better development
  reactStrictMode: true,

  // Optimize fonts
  optimizeFonts: true,

  // Production source maps (disable for smaller builds)
  productionBrowserSourceMaps: false,

  /** Security headers are primarily handled in src/middleware.ts.
   *  These serve as a fallback for static assets not matched by middleware. */
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/fonts/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
