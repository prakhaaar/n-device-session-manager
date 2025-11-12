/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wellfound.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "photos.wellfound.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
