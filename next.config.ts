import type { NextConfig } from "next";
 
const nextConfig: NextConfig = {
  images: {
    domains: ["res.cloudinary.com", "via.placeholder.com"],
  },
  // Needed for Quill & Three.js which use browser-only APIs
  webpack: (config) => {
    config.externals = [...(config.externals || []), { canvas: "canvas" }];
    return config;
  },
};
 
export default nextConfig;
 