/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/download',
        destination: 'https://play.google.com/store/apps/details?id=com.sol7app&hl=en-US&ah=MOOy4RLOyhYN9JJfzQR8Uzq8HYI&pli=1',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
