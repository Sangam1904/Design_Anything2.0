/** @type {import('next').NextConfig} */
// GitHub Pages uses a subpath; Vercel serves from the domain root (VERCEL=1 at build time).
const basePath =
  process.env.VERCEL === '1' ? '' : process.env.GITHUB_PAGES_BASE_PATH || ''

const nextConfig = {
  // Enable static export for GitHub Pages and Vercel
  output: 'export',
  trailingSlash: true,

  basePath,
  env: {
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : ''),
  },
  
  // Disable image optimization for static export
  images: {
    unoptimized: true,
    domains: ['localhost', 'images.unsplash.com', 'via.placeholder.com'],
    formats: ['image/webp', 'image/avif'],
  },
  
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(glb|gltf)$/,
      use: {
        loader: 'file-loader',
        options: {
          publicPath: '/_next/static/models/',
          outputPath: 'static/models/',
        },
      },
    });
    config.module.rules.push({
      test: /content\/blog\/.*\.html$/,
      type: 'asset/source',
    });
    // Workaround Windows ENOENT rename cache errors by disabling persistent cache in dev
    if (process.env.NODE_ENV === 'development') {
      config.cache = false
    }
    return config;
  },
}

module.exports = nextConfig
