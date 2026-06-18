import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    reactRoot: true,
  },
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;