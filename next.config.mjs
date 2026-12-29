/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/identity", destination: "/about", permanent: false },
      { source: "/engineering", destination: "/#timeline", permanent: false },
      { source: "/archive", destination: "/writeups", permanent: false },
      { source: "/archive/writeups/:slug", destination: "/writeups/:slug", permanent: false },
      { source: "/research", destination: "/projects?category=research", permanent: false },
    ];
  },
};

export default nextConfig;
