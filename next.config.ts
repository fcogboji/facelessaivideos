import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Fix for clientReferenceManifest error
    serverActions: {
      allowedOrigins: ['localhost:3000', 'localhost:3001'],
    },
  },
  // Move serverComponentsExternalPackages to root level
  serverExternalPackages: ['@prisma/client'],
  // Disable webpack cache warnings
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      config.cache = false;
    }
    return config;
  },
  // Add output configuration for better stability
  output: 'standalone',
};

export default nextConfig;
