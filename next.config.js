/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    domains: [
      "cdn.donrifa.com",
      "dkzgp10lku01a.cloudfront.net",
      "de76f8ebaaega.cloudfront.net",
      "s3.us-east-1.amazonaws.com",
      "res.cloudinary.com",
    ],
  },
  productionBrowserSourceMaps: false,
  swcMinify: true,
  compress: true,

  env: {
    NEXT_PUBLIC_NODE_DMS_API: process.env.NEXT_PUBLIC_NODE_DMS_API,
    NEXT_PUBLIC_PYTHON_API: process.env.NEXT_PUBLIC_PYTHON_API,
  },

  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=86400, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },

  experimental: {
    scrollRestoration: true,
  },
};

module.exports = nextConfig;
