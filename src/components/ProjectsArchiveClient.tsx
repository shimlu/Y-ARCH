"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Header } from "./Header";
import { StudioFooter } from "./StudioFooter";
import { ProjectBriefDrawer } from "./ProjectBriefDrawer";
import {
  PROJECT_CATEGORIES,
  SELECTED_WORKS,
  type FinishTierId,
  type ProjectCategory,
} from "@/data/studioData";
import { EASE_ARCH } from "@/lib/motion";

export function ProjectsArchiveClient() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedTierId, setSelectedTierId] = useState<FinishTierId>("elegant");
  const [sqm, setSqm] = useState<number>(120);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return SELECTED_WORKS;
    return SELECTED_WORKS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-white text-[#111114]">
      <Header onStartProject={() => setIsDrawerOpen(true)} />

      <main className="pt-16">
        <section className="py-14 sm:py-20 border-b border-[#111114]/10">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A] transition-colors hover:text-[#3B1E6D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
              <span>Back to Overview</span>
            </Link>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#111114]/10 pb-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B1E6D]">
                  YEXUE ARCHIVE · 2025—2026
                </p>
                <h1 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#111114]">
                  All Projects
                </h1>
              </div>

              {/* Minimal Underline Category Filter */}
              <div
                role="tablist"
                aria-label="Filter archive by category"
                className="no-scrollbar flex gap-6 overflow-x-auto"
              >
                {PROJECT_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`relative pb-2 text-[13px] font-medium transition-colors cursor-pointer shrink-0 ${
                        isActive
                          ? "text-[#3B1E6D]"
                          : "text-[#71717A] hover:text-[#111114]"
                      }`}
                    >
                      {cat.label}
                      {isActive && (
                        <motion.div
                          layoutId="archive-category-line"
                          transition={{ duration: 0.3, ease: EASE_ARCH }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3B1E6D]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE_ARCH }}
                className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12"
              >
                {filteredProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="group block focus:outline-none"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden border border-[#111114]/10 bg-[#F4F4F6]">
                      <img
                        src={project.cover}
                        alt={project.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#111114]/10 pb-3">
                      <h2 className="text-[17px] font-medium tracking-[-0.02em] text-[#111114] transition-colors group-hover:text-[#3B1E6D]">
                        {project.title}
                      </h2>
                      <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-[#71717A]">
                        {project.categoryLabel} · {project.sqm} SQM ·{" "}
                        {project.year}
                      </span>
                    </div>
                  </Link>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>

      <StudioFooter onScheduleBriefing={() => setIsDrawerOpen(true)} />

      <ProjectBriefDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        drawerMode="general"
        selectedTierId={selectedTierId}
        onSelectTier={setSelectedTierId}
        sqm={sqm}
        onChangeSqm={setSqm}
        storeys={2}
      />
    </div>
  );
}

