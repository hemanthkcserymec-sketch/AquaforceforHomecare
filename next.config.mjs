/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/inquiry-form",
        destination: "/inquiryform",
        permanent: false,
      },
      {
        source: "/inquiry",
        destination: "/inquiryform",
        permanent: false,
      },
      {
        source: "/enquiryform",
        destination: "/inquiryform",
        permanent: false,
      },
      {
        source: "/enquiry",
        destination: "/inquiryform",
        permanent: false,
      },
      {
        source: "/aquaforceforhomecare",
        destination: "/inquiryform?category=Home+Care",
        permanent: false,
      },
      {
        source: "/aquaforceforcorporatecare",
        destination: "/inquiryform?category=Corporate+%26+Facility+Care",
        permanent: false,
      },
      {
        source: "/aquaforceforhome",
        destination: "/inquiryform?category=Home+Care",
        permanent: false,
      },
      {
        source: "/aquaforceforcorporate",
        destination: "/inquiryform?category=Corporate+%26+Facility+Care",
        permanent: false,
      },
      {
        source: "/homecare",
        destination: "/",
        permanent: false,
      },
      {
        source: "/corporatecare",
        destination: "/inquiryform?category=Corporate+%26+Facility+Care",
        permanent: false,
      },
      {
        source: "/profile",
        destination: "/account?tab=profile",
        permanent: false,
      },
      {
        source: "/orders",
        destination: "/account?tab=orders",
        permanent: false,
      },
      {
        source: "/track",
        destination: "/account?tab=orders",
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/aquaforceforautocare/:path*",
          destination: "/:path*",
        },
        {
          source: "/aquaforceforautocare",
          destination: "/",
        },
      ],
    };
  },
  async headers() {
    const immutableCache = [
      { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
    ];
    const imageRevalidateCache = [
      { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
    ];
    return [
      { source: "/images/:path*", headers: imageRevalidateCache },
      { source: "/homecare-assets/:path*", headers: imageRevalidateCache },
      { source: "/customer-videos/:path*", headers: immutableCache },
      { source: "/:file*.mp4", headers: immutableCache },
      { source: "/:file*.webp", headers: imageRevalidateCache },
      { source: "/:file*.svg", headers: immutableCache },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    minimumCacheTTL: 3600,
    qualities: [75, 80, 82, 85, 90, 100],
    localPatterns: [
      {
        pathname: "/**",
      },
    ],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
