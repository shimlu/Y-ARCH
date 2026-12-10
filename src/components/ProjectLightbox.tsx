"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectItem, FinishTierId } from "@/data/studioData";
import { EASE_ARCH } from "@/lib/motion";

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquireSimilar: (tierId: FinishTierId, sqm: number) => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onInquireSimilar,
}: ProjectLightboxProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  const handleNext = useCallback(() => {
    if (!project) return;
    setActiveIndex((prev) => (prev + 1) % project.gallery.length);
  }, [project]);

  const handlePrev = useCallback(() => {
    if (!project) return;
    setActiveIndex(
      (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
    );
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose, handleNext, handlePrev]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE_ARCH }}
          className="fixed inset-0 z-50 flex h-[100dvh] flex-col bg-[#111114] text-white"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-8">
            <div className="min-w-0 pr-4">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/60 truncate">
                {project.meta} · {project.location}
              </p>
              <h2 className="mt-1 text-lg sm:text-xl font-medium tracking-[-0.02em] text-white truncate">
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project viewer"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none border border-white/15 text-white transition-colors hover:border-white hover:bg-white hover:text-[#111114] cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>

          {/* Main Image Viewport */}
          <div className="relative flex-1 overflow-hidden flex items-center justify-center px-4 py-4 sm:px-12 sm:py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.gallery[activeIndex]?.src}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE_ARCH }}
                className="relative flex h-full w-full max-w-5xl items-center justify-center"
              >
                <img
                  src={project.gallery[activeIndex]?.src}
                  alt={project.gallery[activeIndex]?.caption || project.title}
                  className="max-h-full max-w-full object-contain border border-white/10"
                />
              </motion.div>
            </AnimatePresence>

            {/* Left / Right Nav Arrows */}
            {project.gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-none border border-white/15 bg-[#111114]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#3B1E6D] hover:border-[#3B1E6D] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.25} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-none border border-white/15 bg-[#111114]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#3B1E6D] hover:border-[#3B1E6D] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
                </button>
              </>
            )}
          </div>

          {/* Bottom Bar: Thumbnails + Action */}
          <div className="border-t border-white/10 px-4 py-3 sm:px-8 sm:py-4">
            <div className="mx-auto flex max-w-6xl flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {/* Caption + Thumbnails */}
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
                {project.gallery.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${item.caption}`}
                    className={`relative h-11 w-16 shrink-0 overflow-hidden rounded-none border transition-all cursor-pointer ${
                      idx === activeIndex
                        ? "border-[#3B1E6D] ring-1 ring-[#3B1E6D]"
                        : "border-white/15 opacity-50 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
                <span className="hidden md:inline-block pl-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
                  {String(activeIndex + 1).padStart(2, "0")}/
                  {String(project.gallery.length).padStart(2, "0")} —{" "}
                  {project.gallery[activeIndex]?.caption}
                </span>
              </div>

              {/* Direct Inquiry Action */}
              <button
                type="button"
                onClick={() => {
                  const { tierId, sqm } = project;
                  onClose();
                  onInquireSimilar(tierId, sqm);
                }}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-none bg-[#3B1E6D] px-5 py-3 text-[12px] font-medium text-white transition-colors hover:bg-white hover:text-[#111114] cursor-pointer"
              >
                <span>Inquire About Similar Build</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

