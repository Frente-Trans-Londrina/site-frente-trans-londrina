import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // fotos da Equipe no Vercel Blob (fora do Git)
  images: { remotePatterns: [new URL("https://*.public.blob.vercel-storage.com/equipe/**")] },
  // a página Links virou Notícias (decisão do grupo, 08/12); o endereço antigo segue funcionando
  redirects: async () => [
    { source: "/links", destination: "/noticias", permanent: true },
    { source: "/inicio", destination: "/", permanent: true },
  ],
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
