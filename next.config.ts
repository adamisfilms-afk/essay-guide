import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Essay uploads go through a Server Action (default limit 1 MB).
      // Vercel itself caps request bodies at 4.5 MB; files are limited to
      // 4 MB in lib/uploads/essay.ts.
      bodySizeLimit: "4.5mb",
    },
  },
};

export default nextConfig;
