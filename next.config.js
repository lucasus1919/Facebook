/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // appDir is now stable in Next.js 14, no need for experimental flag
  },
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com', 'picsum.photos'],
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    // Handle Three.js in Next.js
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        os: false,
      };
    }

    // Handle .glb, .gltf, and other 3D model files
    config.module.rules.push({
      test: /\.(glb|gltf)$/,
      use: {
        loader: 'file-loader',
        options: {
          outputPath: 'static/models/',
          publicPath: '/_next/static/models/',
        },
      },
    });

    // Handle audio files
    config.module.rules.push({
      test: /\.(mp3|wav|ogg)$/,
      use: {
        loader: 'file-loader',
        options: {
          outputPath: 'static/audio/',
          publicPath: '/_next/static/audio/',
        },
      },
    });

    return config;
  },
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT' },
          { key: 'Access-Control-Allow-Headers', value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version' },
        ],
      },
    ];
  },
  env: {
    CUSTOM_KEY: 'facebook-clone-3d',
    NEXT_PUBLIC_APP_URL: process.env.NODE_ENV === 'production' ? 'https://your-domain.com' : 'http://localhost:3000',
  },
  swcMinify: true,
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
};

module.exports = nextConfig;