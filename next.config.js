/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allow existing template images/assets from public
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
