
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Emit blog/<slug>/index.html so article URLs resolve on plain static hosting
  trailingSlash: true,

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
