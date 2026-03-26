/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dress-showroom-images.s3.us-east-1.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;