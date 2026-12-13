import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones and tablets on the same Wi-Fi use the dev server (npm run dev).
  allowedDevOrigins: ["MacBook-Air.local", "192.168.0.103"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
