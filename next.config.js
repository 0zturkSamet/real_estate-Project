/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bayut-production.s3.eu-central-1.amazonaws.com",
      },
    ],
  },
  typescript: {
    // Enable type checking during production builds
    ignoreBuildErrors: false,
  },
  eslint: {
    // Run ESLint on these directories during production builds
    dirs: ["pages", "components", "utils", "lib", "app"],
  },
};

module.exports = nextConfig;
