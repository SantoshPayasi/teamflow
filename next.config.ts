import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images:{
    remotePatterns:[
      {
        protocol: 'https',
        hostname: 'gist.github.com'
      }
    ]
  }
};

export default nextConfig;
