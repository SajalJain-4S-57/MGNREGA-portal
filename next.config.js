// next.config.js
// Configuration for Next.js application

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  
  env: {
    NEXT_PUBLIC_APP_NAME: 'Our Voice, Our Rights',
  },
  
  // Enable JSON imports
  webpack: (config) => {
    config.resolve.fallback = { fs: false }
    return config
  },
  
  images: {
    domains: ['upload.wikimedia.org', 'nrega.nic.in'],
  },
}

module.exports = nextConfig