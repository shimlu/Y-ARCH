"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HOME_SELECTED_WORKS, SELECTED_WORKS } from "@/data/studioData";
import { EASE_ARCH, VIEWPORT_ONCE, fadeUpArch } from "@/lib/motion";

export function SelectedWorks() {
  return (
    <section
      id="works"
      className="scroll-mt-20 border-b border-[#111114]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Clean Header Row */}
        <motion.div
          variants={fadeUpArch}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#111114]/10 pb-5"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
              SELECTED PROJECTS
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#111114]">
              Recent Works
            </h2>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#111114] transition-colors hover:text-[#3B1E6D]"
          >
            <span>
              View All {String(SELECTED_WORKS.length).padStart(2, "0")} Projects
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.25}
            />
          </Link>
        </motion.div>

        {/* Minimal 2x2 Curated Project Grid (Zero Floating Badge Clutter) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {HOME_SELECTED_WORKS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: EASE_ARCH,
              }}
            >
              <Link
                href={`/projects/${project.id}`}
                className="group block focus:outline-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#111114]/10 bg-[#F4F4F6]">
                  <img
                    src={project.cover}
                    alt={project.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#111114]/10 pb-3">
                  <h3 className="text-[16px] sm:text-[17px] font-medium tracking-[-0.02em] text-[#111114] transition-colors group-hover:text-[#3B1E6D]">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-[#71717A]">
                    {project.categoryLabel} · {project.sqm} SQM
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
