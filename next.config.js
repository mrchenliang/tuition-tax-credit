/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  // If deploying to a subdirectory, uncomment and set your repository name:
  // basePath: '/tuition-tax-credit',
  // trailingSlash: true,
}

module.exports = nextConfig
