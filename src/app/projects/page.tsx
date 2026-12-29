import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse 12 live client websites and interactive industry demos built by WebAagan — travel agencies, online stores, clinics, schools, colleges, NGOs, restaurants, and local businesses.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return <ProjectsDirectory />;
}
