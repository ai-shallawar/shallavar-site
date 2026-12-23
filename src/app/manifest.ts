import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shallavar Technologies",
    short_name: "Shallavar",
    description: "Websites and mobile apps, made in Bangalore.",
    start_url: "/",
    display: "browser",
    background_color: "#dceefd",
    theme_color: "#dceefd",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
