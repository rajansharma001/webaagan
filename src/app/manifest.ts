import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WebAagan | Websites for Business in Nepal",
    short_name: "WebAagan",
    description:
      "Fast, easy to use websites for businesses across Banke, Bardiya, Surkhet, all of Nepal, and international clients.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF6EE",
    theme_color: "#0D2C54",
    icons: [
      {
        src: "/assets/favicon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
