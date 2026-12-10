"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { YexueLogo } from "./YexueLogo";
import { EASE_ARCH } from "@/lib/motion";

interface IntroCurtainProps {
  isOpen: boolean;
  onComplete: () => void;
}

export function IntroCurtain({ isOpen, onComplete }: IntroCurtainProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      onComplete();
    }, 2700);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onComplete]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="yexue-intro-curtain"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: EASE_ARCH }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#111114] text-white select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Yexue Architecture Studio Intro"
        >
          {/* Subtle Architectural Drafting Grid */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/[0.05]" />
            <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 bg-white/[0.05]" />
            <div className="absolute left-6 sm:left-12 top-0 bottom-0 w-px bg-white/[0.04]" />
            <div className="absolute right-6 sm:right-12 top-0 bottom-0 w-px bg-white/[0.04]" />
          </div>

          {/* Top Corner Monospace Telemetry */}
          <div className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-12 sm:py-8">
            <motion.span
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_ARCH }}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45"
            >
              00.00 // YEXUE.ARCH
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_ARCH }}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45"
            >
              METRO MANILA · 2026
            </motion.span>
          </div>

          {/* Center Title Card Sequence */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: EASE_ARCH }}
              className="mb-6 flex items-center justify-center bg-white p-2.5 border border-white/15"
            >
              <YexueLogo className="w-12 h-12 sm:w-14 sm:h-14" />
            </motion.div>

            {/* Expanding Violet Datum Rule */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_ARCH }}
              className="mb-6 h-[1.5px] w-48 sm:w-72 origin-center bg-[#3B1E6D]"
            />

            {/* Studio Wordmark */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, delay: 0.45, ease: EASE_ARCH }}
                className="text-2xl sm:text-4xl font-medium uppercase tracking-[0.34em] text-white pl-[0.34em]"
              >
                YEXUE
              </motion.h1>
            </div>

            {/* Game-Style Studio Subtitle */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.42em" }}
              animate={{ opacity: 1, letterSpacing: "0.26em" }}
              transition={{ duration: 0.75, delay: 0.75, ease: EASE_ARCH }}
              className="mt-4 font-mono text-[11px] sm:text-[13px] uppercase text-[#B9A3E3] pl-[0.26em]"
            >
              DESIGN | BUILD · ARCHITECTURE STUDIO
            </motion.p>
          </div>

          {/* Bottom Loading Hairline & Skip Control */}
          <div className="relative z-10 px-6 py-6 sm:px-12 sm:py-8">
            <div className="mb-3 flex items-center justify-between gap-4">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.9 }}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50"
              >
                INITIALIZING ARCHITECTURE STUDIO
              </motion.span>

              <button
                type="button"
                onClick={onComplete}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60 transition-colors hover:text-white cursor-pointer"
              >
                SKIP INTRO →
              </button>
            </div>

            <div className="h-[1.5px] w-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.4, delay: 0.15, ease: "easeInOut" }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full bg-[#3B1E6D]"
              />
            </div>
          </div>

          {/* Bottom Violet Exit Hairline */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#3B1E6D]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

