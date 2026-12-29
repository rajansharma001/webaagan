import type { Metadata } from "next";
import { LinksHubClient } from "@/components/LinksHubClient";

export const metadata: Metadata = {
  title: "Official Links",
  description:
    "All official links for WebAagan — WhatsApp, Call, Email, Services & Pricing, Website, Instagram, Facebook, TikTok, Threads, YouTube, LinkedIn, and Google Maps.",
  alternates: {
    canonical: "/links",
  },
};

export default function LinksPage() {
  return <LinksHubClient />;
}
