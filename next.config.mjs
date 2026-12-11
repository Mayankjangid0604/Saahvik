/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old template marketplace was removed; send its URLs to the home page.
  async redirects() {
    return [
      { source: '/templates', destination: '/', permanent: true },
      { source: '/tiers/:path*', destination: '/', permanent: true },
      { source: '/demo/:path*', destination: '/', permanent: true },
      { source: '/custom', destination: '/#contact', permanent: true },
      { source: '/coming-soon', destination: '/#work', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/api/:path*', destination: '/', permanent: true },
      // Holiday website demos for Tbilisi (static files in public/demos/tbilisi).
      { source: '/demos/tbilisi', destination: '/demos/tbilisi/index.html', permanent: false },
      { source: '/tbilisi', destination: '/demos/tbilisi/index.html', permanent: false },
      { source: '/favicon.ico', destination: '/icon.svg', permanent: true },
    ];
  },
};

export default nextConfig;
