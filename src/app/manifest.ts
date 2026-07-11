import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arcane - NosTale Private Server",
    short_name: "Arcane",
    description: "Arcane NosTale private server, wiki, rankings, news, and account tools.",
    start_url: "/",
    display: "standalone",
    background_color: "#001030",
    theme_color: "#001030",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
