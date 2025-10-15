/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  // توجيه /home إلى /
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
    ];
  },

  // لا تُصدّر أي مفاتيح حساسة للمتصفح: فقط NEXT_PUBLIC_*
  experimental: {},
};

export default nextConfig;
