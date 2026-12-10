"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FEATURED_CAROUSEL_WORKS } from "@/data/studioData";
import { EASE_ARCH } from "@/lib/motion";

const AUTO_DURATION_MS = 6000;

export function FeaturedCarousel() {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dragInfo = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    deltaX: 0,
  });

  const total = FEATURED_CAROUSEL_WORKS.length;
  const currentProject = FEATURED_CAROUSEL_WORKS[activeIndex];

  const scrollToSlide = useCallback(
    (targetIndex: number) => {
      const el = trackRef.current;
      if (!el) return;
      const wrapped = ((targetIndex % total) + total) % total;
      el.scrollTo({
        left: wrapped * el.clientWidth,
        behavior: "smooth",
      });
      setActiveIndex(wrapped);
    },
    [total]
  );

  // Sync activeIndex with native scroll (mobile swipe, trackpad, or arrows)
  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0 || dragInfo.current.active) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx >= 0 && nextIdx < total && nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  }, [activeIndex, total]);

  // Auto-advance cleanly when not interacting
  useEffect(() => {
    if (isPaused || isDragging) return;
    const timer = setInterval(() => {
      scrollToSlide(activeIndex + 1);
    }, AUTO_DURATION_MS);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused, isDragging, scrollToSlide]);

  // Keep slide aligned on window resize
  useEffect(() => {
    const handleResize = () => {
      const el = trackRef.current;
      if (!el) return;
      el.scrollTo({ left: activeIndex * el.clientWidth, behavior: "auto" });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex]);

  // Smooth PC Mouse Drag
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    setIsDragging(true);
    setIsPaused(true);
    dragInfo.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: el.scrollLeft,
      deltaX: 0,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragInfo.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const delta = e.pageX - dragInfo.current.startX;
    dragInfo.current.deltaX = delta;
    el.scrollLeft = dragInfo.current.startScrollLeft - delta;
  };

  const finishMouseDrag = () => {
    if (!dragInfo.current.active) return;
    const el = trackRef.current;
    const delta = dragInfo.current.deltaX;
    dragInfo.current.active = false;
    setIsDragging(false);
    setIsPaused(false);

    if (!el || el.clientWidth === 0) return;

    const threshold = Math.min(90, el.clientWidth * 0.12);
    if (delta < -threshold) {
      scrollToSlide(activeIndex + 1);
    } else if (delta > threshold) {
      scrollToSlide(activeIndex - 1);
    } else {
      scrollToSlide(activeIndex);
    }
  };

  const handleSlideClick = (projectId: string) => {
    if (Math.abs(dragInfo.current.deltaX) >= 8) {
      dragInfo.current.deltaX = 0;
      return;
    }
    router.push(`/projects/${projectId}`);
  };

  return (
    <section
      id="featured"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        finishMouseDrag();
      }}
      className="scroll-mt-20 border-b border-[#111114]/10 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Clean Swiss Header */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
              FEATURED DESIGNS · {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#111114]">
              Signature Works
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous featured design"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-[#111114]/15 bg-white text-[#111114] transition-colors hover:border-[#3B1E6D] hover:text-[#3B1E6D] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next featured design"
              className="flex h-10 w-10 items-center justify-center rounded-none border border-[#111114]/15 bg-white text-[#111114] transition-colors hover:border-[#3B1E6D] hover:text-[#3B1E6D] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>
        </div>

        {/* Smooth Native-Swipe & Mouse-Drag Horizontal Track */}
        <div className="relative border border-[#111114]/15 bg-[#F4F4F6]">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={finishMouseDrag}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className={`no-scrollbar flex w-full overflow-x-auto touch-pan-x touch-pan-y select-none ${
              isDragging
                ? "snap-none cursor-grabbing"
                : "snap-x snap-mandatory cursor-grab"
            }`}
          >
            {FEATURED_CAROUSEL_WORKS.map((project) => (
              <div
                key={project.id}
                onClick={() => handleSlideClick(project.id)}
                className="relative aspect-[16/10] lg:aspect-[21/10] w-full shrink-0 snap-center overflow-hidden"
              >
                <img
                  src={project.cover}
                  alt={project.title}
                  draggable={false}
                  className="h-full w-full object-cover object-center pointer-events-none"
                />
              </div>
            ))}
          </div>

          {/* Auto-Advance Hairline Progress Bar */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-[2px] bg-white/30">
            <motion.div
              key={`${activeIndex}-${isPaused}-${isDragging}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isPaused || isDragging ? 0 : 1 }}
              transition={{
                duration:
                  isPaused || isDragging ? 0.2 : AUTO_DURATION_MS / 1000,
                ease: "linear",
              }}
              style={{ transformOrigin: "0% 50%" }}
              className="h-full w-full bg-[#3B1E6D]"
            />
          </div>
        </div>

        {/* Minimal Caption Row Below Stage */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#111114]/10 pb-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: EASE_ARCH }}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
            >
              <Link
                href={`/projects/${currentProject.id}`}
                className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#111114] transition-colors hover:text-[#3B1E6D]"
              >
                {currentProject.title}
              </Link>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-[#71717A]">
                {currentProject.categoryLabel} · {currentProject.sqm} SQM ·{" "}
                {currentProject.location}
              </span>
            </motion.div>
          </AnimatePresence>

          <Link
            href={`/projects/${currentProject.id}`}
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#111114] transition-colors hover:text-[#3B1E6D]"
          >
            <span>View Project</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.25}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
