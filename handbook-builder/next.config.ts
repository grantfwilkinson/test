import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    turbo: {
      rules: {
        '*.md': {
          loaders: ['raw-loader'],
        },
      },
    },
  },
};

export default nextConfig;
