/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // https://res.cloudinary.com/dj493l0jy/image/upload/v1773919355/foods/8885d5f9-26b6-4312-b326-7e06822e5744.png
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
