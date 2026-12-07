import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // fotos da Equipe no Vercel Blob (fora do Git)
  images: { remotePatterns: [new URL("https://*.public.blob.vercel-storage.com/equipe/**")] },
  cacheComponents: true,
  partialPrefetching: true,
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
