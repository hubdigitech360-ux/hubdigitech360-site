import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js limite par défaut le corps d'une Server Action à 1 Mo — trop
  // bas pour nos formulaires avec upload de fichier (photo d'équipe/média
  // Vision jusqu'à 8 Mo, vidéo de publication jusqu'à 80 Mo, voir
  // src/lib/uploads.ts § TAILLE_MAX_IMAGE/TAILLE_MAX_VIDEO — c'est CETTE
  // limite applicative qui reste la vraie borne, pas celle-ci).
  experimental: {
    serverActions: {
      bodySizeLimit: "90mb",
    },
  },
  // En-têtes de sécurité HTTP (audit avant mise en ligne, même mesure que
  // performa360-mvp/next.config.ts).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
