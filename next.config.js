// next.config.js - REPLACE YOUR ENTIRE FILE

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable standalone output for better Vercel deployment
  output: 'standalone',

  turbopack: {
    root: __dirname,
  },

  outputFileTracingIncludes: {
    '/': ['./data/india-college-explorer.json', './data/bihar-credit-card-colleges.json'],
    '/api/**': ['./data/india-college-explorer.json', './data/bihar-credit-card-colleges.json'],
  },
  
  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  
  // Enable compression
  compress: true,
  
  // Add cache headers for Bihar Credit Card page
  async headers() {
    return [
      {
        source: '/bihar-credit-card',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;