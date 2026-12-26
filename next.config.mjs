/** @type {import('next').NextConfig} */
const nextConfig = {
  // No image server on a static host, so images ship as they are.
  images: { unoptimized: true },
  // Plain files in out/. Response headers live in public/staticwebapp.config.json.
  output: 'export',
  trailingSlash: true
}

export default nextConfig
