// next.config.js
const isProd = process.env.NODE_ENV === 'production';
const repoName = 'Site-Lava-Jato';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  
  // GitHub Pages precisa disso:
  basePath: isProd ? `/${repoName}` : '',
  assetPrefix: isProd ? `/${repoName}/` : '',
  
  // Se usar trailingSlash (opcional, ajuda no GitHub Pages):
  trailingSlash: true,
  
  experimental: {
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  compress: true,
  poweredByHeader: false,
}

module.exports = nextConfig
