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
      // Wedding website demo (2 looks) and Sikar cafe QR-menu demo (static files in public/demos).
      { source: '/wedding', destination: '/demos/wedding/index.html', permanent: false },
      { source: '/demos/wedding', destination: '/demos/wedding/index.html', permanent: false },
      { source: '/cafe', destination: '/demos/cafe/index.html', permanent: false },
      { source: '/demos/cafe', destination: '/demos/cafe/index.html', permanent: false },
      // Restaurant digital menu demo; the menu is read live from a Google Sheet.
      { source: '/restaurant', destination: '/demos/restaurant/index.html', permanent: false },
      { source: '/demos/restaurant', destination: '/demos/restaurant/index.html', permanent: false },
      { source: '/favicon.ico', destination: '/icon.svg', permanent: true },
    ];
  },
};

export default nextConfig;
