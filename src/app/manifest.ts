import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WebAagan — Websites for Business",
    short_name: "WebAagan",
    description:
      "Fast, 90+ PageSpeed mobile-first websites for businesses across Banke, Bardiya, Surkhet, all of Nepal, and international clients.",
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
