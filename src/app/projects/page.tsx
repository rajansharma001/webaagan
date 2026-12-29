import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse real websites built by WebAagan — Ambikeshori Travels, BANAU Store, Best Mid West Tours, Bheri Dental Clinic, and BEE Group Nepal.",
};

export default function ProjectsPage() {
  return <ProjectsDirectory />;
}
