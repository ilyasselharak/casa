import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Electro Casa, électroménager au Maroc",
    short_name: "Electro Casa",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f2f7",
    theme_color: "#3a1244",
    lang: "fr-MA",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
