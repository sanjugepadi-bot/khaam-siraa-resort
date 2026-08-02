import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#faf6ee",
    theme_color: "#1f4d3a",
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
