/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
