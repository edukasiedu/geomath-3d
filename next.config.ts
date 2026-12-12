import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: isProd ? '/geomath-3d' : '',
  assetPrefix: isProd ? '/geomath-3d/' : '',
};

export default nextConfig;
