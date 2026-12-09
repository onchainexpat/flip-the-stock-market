/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages from the old site that people may still have links to.
  async redirects() {
    return [
      { source: '/share/:path*', destination: '/spx6900-vs-sp500', permanent: true },
      { source: '/temp/:path*', destination: '/', permanent: true },
    ];
  },
};

module.exports = nextConfig;
