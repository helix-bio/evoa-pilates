import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/* The name, colours and icons a phone uses when someone saves the site to their home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EVOA Pilates",
    short_name: "EVOA",
    description: siteConfig.description,
    start_url: "/",
    display: "browser",
    background_color: "#b9c5b1",
    theme_color: "#b9c5b1",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
