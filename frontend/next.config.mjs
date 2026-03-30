const nextConfig = {
  output: "export",
  trailingSlash: true,
  reactCompiler: true,

  images: {
    unoptimized: true, // IMPORTANT for S3
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dress-showroom-images.s3.us-east-1.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;