/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "motion",
    "framer-motion",
    "@paper-design/shaders-react",
    "@paper-design/shaders",
  ],
}

module.exports = nextConfig
