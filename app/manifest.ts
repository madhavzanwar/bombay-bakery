import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "New Bombay Bakery - Khamgaon",
    short_name: "New Bombay Bakery",
    description:
      "Celebration cakes, pastries and bakery favourites in Khamgaon, Maharashtra.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f1e6", // Light theme background from globals.css
    theme_color: "#a67c52", // Light theme primary from globals.css
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
