/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Local assets only; Next 16 defaults enable AVIF/WebP and a 1y cache TTL.
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
