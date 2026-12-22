import type { Metadata } from "next";
import { ProjectInvitation, ProjectsFooter } from "@/components/footers";
import { Header } from "@/components/header";
import { ProjectsGallery } from "@/components/projects-gallery";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore the problem behind Generous9ja, how GENEROUS built it, and what the live marketplace looks like today.",
};

export default function Projects() {
  return (
    <>
      <Header look="projects" current="Projects" />
      <main id="main">
        <ProjectsGallery />
        <ProjectInvitation />
      </main>
      <ProjectsFooter />
    </>
  );
}
