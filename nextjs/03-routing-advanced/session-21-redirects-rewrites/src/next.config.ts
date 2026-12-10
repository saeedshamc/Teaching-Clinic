import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // permanent — SEO friendly برای URLهای قدیمی
      { source: "/old-about", destination: "/about", permanent: true },
      { source: "/old-blog/:slug", destination: "/blog/:slug", permanent: true },
      // temporary — برای A/B یا موقت
      { source: "/promo", destination: "/", permanent: false },
    ];
  },
  async rewrites() {
    return [
      // proxy به external API — URL کاربر تغییر نمی‌کند
      { source: "/api-proxy/:path*", destination: "https://jsonplaceholder.typicode.com/:path*" },
    ];
  },
};

export default nextConfig;
