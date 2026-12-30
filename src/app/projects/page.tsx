import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse 12 live client websites and interactive demos built by WebAagan for travel agencies, online shops, clinics, schools, colleges, NGOs, restaurants, and local businesses.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return <ProjectsDirectory />;
}
