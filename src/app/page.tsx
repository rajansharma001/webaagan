import type { Metadata } from "next";
import { HomeInteractive } from "@/components/HomeInteractive";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeInteractive />;
}
