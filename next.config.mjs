/** @type {import('next').NextConfig} */
// Force rebuild: Founders section completely removed - 2025-11-19
// Build ID: no-founders-v3
// Test auto-deploy: 2025-11-19 20:30
const nextConfig = {
  generateBuildId: async () => {
    return 'no-founders-build-v3'
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'blob.v0.dev',
      },
    ],
  },
}

export default nextConfig
