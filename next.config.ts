import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Old resume URL, still linked from older applications.
    return [{ source: "/avinash.pdf", destination: "/avi.pdf", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
