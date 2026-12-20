/** @type {import('next').NextConfig} */
const nextConfig = {
  // NEXT_DIST_DIR lets parallel dev servers / builds use separate output dirs.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  async redirects() {
    return [{ source: '/v5', destination: '/', permanent: true }];
  },
  images: {
    // Local assets only; Next 16 defaults enable AVIF/WebP and a 1y cache TTL.
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
