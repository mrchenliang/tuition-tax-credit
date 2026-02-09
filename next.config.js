/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'export',
  basePath: '/tuition-tax-credit',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
