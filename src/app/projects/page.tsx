import type { Metadata } from "next";
import { ProjectsArchiveClient } from "@/components/ProjectsArchiveClient";

export const metadata: Metadata = {
  title: "Projects Archive | Yexue Architecture",
  description:
    "Explore residential, bespoke interior, and commercial design-build works by Yexue Architecture.",
};

export default function ProjectsArchivePage() {
  return <ProjectsArchiveClient />;
}

