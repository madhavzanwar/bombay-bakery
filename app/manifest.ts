import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
export default function manifest(): MetadataRoute.Manifest { return { name: `${SITE.name} · Khamgaon`, short_name: SITE.name, description: SITE.description, start_url: "/", display: "standalone", background_color: "#fff8eb", theme_color: "#741e25", icons: [{ src: "/icon-192x192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" }] }; }

