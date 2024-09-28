/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.cso-platform.org',
        port: '',
      },
    ],
  },
};

export default nextConfig;
