import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  SELECTED_WORKS,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/studioData";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SELECTED_WORKS.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Yexue Architecture" };
  }
  return {
    title: `${project.title} | Yexue Architecture`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <ProjectDetailClient
      project={project}
      prevProject={prev}
      nextProject={next}
    />
  );
}

