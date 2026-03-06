import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Admin Dashboard",
    short_name: "Dashboard",
    description: "A dashboard built with Next.js and shadcn/ui",
    start_url: "/login",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111827",
    orientation: "portrait",
    icons: [
      {
        src: "/icon-192x192",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon-512x512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
