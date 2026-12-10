"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { EASE_ARCH, lineReveal, fadeUpArch } from "@/lib/motion";

interface HeroBlueprintSliderProps {
  introComplete?: boolean;
}

export function HeroBlueprintSlider({
  introComplete = true,
}: HeroBlueprintSliderProps) {
  const animState = introComplete ? "visible" : "hidden";

  return (
    <section className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#111114] border-b border-[#111114]/10">
      {/* Full-Bleed Edge-to-Edge Walkthrough Video */}
      <motion.div
        initial={false}
        animate={{ scale: introComplete ? 1 : 1.05 }}
        transition={{ duration: 1.2, ease: EASE_ARCH }}
        className="absolute inset-0 h-full w-full select-none"
      >
        <video
          src="/videos/yexue-walkthrough.mp4"
          poster="/images/showcase/turnkey-handover.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Luxury Directional Gradient Scrims for Crisp Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111114]/70 via-[#111114]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114]/65 via-transparent to-[#111114]/20"
      />

      {/* Overlaid Editorial Typography & Actions */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-4 pb-12 pt-24 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="max-w-3xl space-y-5 sm:space-y-6">
          <motion.p
            variants={fadeUpArch}
            initial="hidden"
            animate={animState}
            custom={0}
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/75"
          >
            DESIGN | BUILD · ARCHITECTURE STUDIO
          </motion.p>

          <h1 className="text-[clamp(2.6rem,5.5vw,4.75rem)] font-medium leading-[1.01] tracking-[-0.03em] text-white">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                variants={lineReveal}
                initial="hidden"
                animate={animState}
                custom={0.5}
              >
                Spaces.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                variants={lineReveal}
                initial="hidden"
                animate={animState}
                custom={1.2}
              >
                People.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-[#B9A3E3]"
                variants={lineReveal}
                initial="hidden"
                animate={animState}
                custom={1.9}
              >
                Better Living.
              </motion.span>
            </span>
          </h1>
        </div>

        <motion.div
          variants={fadeUpArch}
          initial="hidden"
          animate={animState}
          custom={2.8}
          className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-white/15 pt-6"
        >
          <p className="max-w-md text-[15px] leading-relaxed text-white/80">
            Residential architecture and turnkey construction engineered for
            clarity.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="#cost-guide"
              className="inline-flex items-center justify-center rounded-none bg-[#3B1E6D] px-6 py-3.5 text-[13px] font-medium tracking-[0.01em] text-white transition-colors duration-300 hover:bg-white hover:text-[#111114]"
            >
              Explore 2026 Cost Guide
            </a>
            <a
              href="#works"
              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-[#111114]/30 backdrop-blur-sm px-5 py-3.5 text-[13px] font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#111114]"
            >
              <span>View Selected Works</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.25} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
