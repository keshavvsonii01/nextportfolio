/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/codesync',
        destination: 'https://codesync--codesync--hd9bgjsqs2p7.code.run/',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
