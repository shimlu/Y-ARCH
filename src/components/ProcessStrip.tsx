"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/studioData";
import { EASE_ARCH, VIEWPORT_ONCE } from "@/lib/motion";

export function ProcessStrip() {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-b border-[#111114]/10 bg-[#F4F4F6]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#111114]/10">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: EASE_ARCH,
              }}
              className={`group relative flex flex-col justify-between p-6 sm:p-8 lg:p-10 transition-colors hover:bg-white ${
                idx < 2 ? "sm:border-b lg:border-b-0 border-[#111114]/10" : ""
              }`}
            >
              {/* Subtle Deep Violet Top Hairline on Hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] w-0 bg-[#3B1E6D] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B1E6D]">
                  {step.index}
                </p>
                <h3 className="mt-3 text-lg font-medium tracking-[-0.02em] text-[#111114]">
                  {step.title}
                </h3>
              </div>

              <p className="mt-4 text-[13.5px] leading-relaxed text-[#71717A]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

