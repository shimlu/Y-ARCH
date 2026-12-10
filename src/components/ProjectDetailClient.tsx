"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "./Header";
import { StudioFooter } from "./StudioFooter";
import { ProjectBriefDrawer } from "./ProjectBriefDrawer";
import {
  FINISH_TIERS,
  type FinishTierId,
  type ProjectItem,
} from "@/data/studioData";
import { EASE_ARCH, VIEWPORT_ONCE, fadeUpArch } from "@/lib/motion";

interface ProjectDetailClientProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const [selectedTierId, setSelectedTierId] = useState<FinishTierId>(
    project.tierId
  );
  const [sqm, setSqm] = useState<number>(project.sqm);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const tier =
    FINISH_TIERS.find((t) => t.id === project.tierId) ?? FINISH_TIERS[2];

  return (
    <div className="min-h-screen bg-white text-[#111114]">
      <Header onStartProject={() => setIsDrawerOpen(true)} />

      <main className="pt-16">
        {/* Top Breadcrumb & Title */}
        <section className="border-b border-[#111114]/10 py-12 sm:py-16">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A] transition-colors hover:text-[#3B1E6D]"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
                <span>All Projects</span>
              </Link>

              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B1E6D]">
                {project.categoryLabel} · {project.year}
              </span>
            </div>

            <motion.div
              variants={fadeUpArch}
              initial="hidden"
              animate="visible"
              className="mt-8 max-w-3xl"
            >
              <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#111114]">
                {project.title}
              </h1>
              <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-[#71717A]">
                {project.summary}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Lead Architectural Photograph */}
        <section className="border-b border-[#111114]/10 bg-[#F4F4F6]">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
            <motion.div
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: EASE_ARCH }}
              className="aspect-[16/10] w-full overflow-hidden border border-[#111114]/15 bg-white"
            >
              <img
                src={project.cover}
                alt={project.title}
                className="h-full w-full object-cover object-center"
              />
            </motion.div>

            {/* 4-Column Architectural Spec Strip */}
            <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 border border-[#111114]/15 bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#111114]/10">
              <div className="p-4 sm:p-5 border-r border-[#111114]/10 lg:border-r-0">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  LOCATION
                </dt>
                <dd className="mt-1.5 text-[14px] font-medium text-[#111114]">
                  {project.location}
                </dd>
              </div>
              <div className="p-4 sm:p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  FLOOR AREA
                </dt>
                <dd className="mt-1.5 font-mono text-[14px] font-medium text-[#111114]">
                  {project.sqm} SQM
                </dd>
              </div>
              <div className="p-4 sm:p-5 border-r border-[#111114]/10 lg:border-r-0">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  FINISH STANDARD
                </dt>
                <dd className="mt-1.5 text-[14px] font-medium text-[#3B1E6D]">
                  {tier.name}
                </dd>
              </div>
              <div className="p-4 sm:p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  MATERIALS
                </dt>
                <dd className="mt-1.5 text-[13px] text-[#111114]">
                  {project.materials.join(" · ")}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Editorial Gallery */}
        {project.gallery.length > 1 && (
          <section className="border-b border-[#111114]/10 py-14 sm:py-20 bg-white">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
              <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                ARCHITECTURAL GALLERY ·{" "}
                {String(project.gallery.length).padStart(2, "0")} PLATES
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.gallery.slice(1).map((item, idx) => (
                  <motion.figure
                    key={item.src}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.06,
                      ease: EASE_ARCH,
                    }}
                    className={
                      idx % 3 === 0 && project.gallery.length > 3
                        ? "md:col-span-2"
                        : ""
                    }
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden border border-[#111114]/10 bg-[#F4F4F6]">
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <figcaption className="mt-3 flex items-baseline justify-between border-b border-[#111114]/10 pb-2.5">
                      <span className="text-[14px] text-[#111114]">
                        {item.caption}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#71717A]">
                        PLATE {String(idx + 2).padStart(2, "0")}
                      </span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Direct Consultation Strip */}
        <section className="border-b border-[#111114]/10 bg-[#F4F4F6] py-12 sm:py-16">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B1E6D]">
                DESIGN | BUILD CONSULTATION
              </p>
              <h2 className="mt-1.5 text-2xl font-medium tracking-[-0.03em] text-[#111114]">
                Planning a similar {project.sqm} SQM build?
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="group inline-flex items-center justify-center gap-3 rounded-none bg-[#111114] px-6 py-4 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-[#3B1E6D] cursor-pointer"
            >
              <span>Inquire via Messenger</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.25}
              />
            </button>
          </div>
        </section>

        {/* Previous / Next Project Navigation */}
        <section className="border-b border-[#111114]/10 bg-white">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#111114]/10">
            <Link
              href={`/projects/${prevProject.id}`}
              className="group flex flex-col justify-between p-6 sm:p-10 transition-colors hover:bg-[#F4F4F6]/60"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                  strokeWidth={1.25}
                />
                <span>PREVIOUS PROJECT</span>
              </span>
              <span className="mt-3 text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#111114] group-hover:text-[#3B1E6D]">
                {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.id}`}
              className="group flex flex-col items-end justify-between p-6 sm:p-10 text-right transition-colors hover:bg-[#F4F4F6]/60"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                <span>NEXT PROJECT</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.25}
                />
              </span>
              <span className="mt-3 text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#111114] group-hover:text-[#3B1E6D]">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </section>
      </main>

      <StudioFooter onScheduleBriefing={() => setIsDrawerOpen(true)} />

      <ProjectBriefDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        drawerMode="project"
        projectContext={{
          title: project.title,
          categoryLabel: project.categoryLabel,
          sqm: project.sqm,
          location: project.location,
          finishName: tier.name,
        }}
        selectedTierId={selectedTierId}
        onSelectTier={setSelectedTierId}
        sqm={sqm}
        onChangeSqm={setSqm}
        storeys={2}
      />
    </div>
  );
}

