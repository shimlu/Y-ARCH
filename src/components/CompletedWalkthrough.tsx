"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { VIEWPORT_ONCE, fadeUpArch } from "@/lib/motion";

interface CompletedWalkthroughProps {
  onInquire: () => void;
}

export function CompletedWalkthrough({ onInquire }: CompletedWalkthroughProps) {
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasInteracted) return;
    const t1 = setTimeout(() => {
      if (!hasInteracted) setSliderPos(36);
    }, 850);
    const t2 = setTimeout(() => {
      if (!hasInteracted) setSliderPos(52);
    }, 1550);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [hasInteracted]);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(Math.max(rawPercent, 4), 96);
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setHasInteracted(true);
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setHasInteracted(true);
      setSliderPos((p) => Math.max(4, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setHasInteracted(true);
      setSliderPos((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section
      id="walkthrough"
      className="scroll-mt-20 border-b border-[#111114]/10 bg-[#F4F4F6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: 5 cols — Editorial Telemetry */}
          <motion.div
            variants={fadeUpArch}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B1E6D]">
                INTERACTIVE COMPARISON · BLUEPRINT TO BUILD
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-medium leading-tight tracking-[-0.03em] text-[#111114]">
                From Blueprint to Turnkey Handover.
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#71717A]">
                Drag across the elevation to compare our architectural CAD
                blueprint with the completed two-storey turnkey
                residence—engineered and built by Yexue.
              </p>
            </div>

            <dl className="divide-y divide-[#111114]/10 border-t border-b border-[#111114]/10">
              <div className="grid grid-cols-12 py-3 items-baseline">
                <dt className="col-span-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  DELIVERY
                </dt>
                <dd className="col-span-7 text-[13px] font-medium text-[#111114]">
                  Full Design &amp; Build
                </dd>
              </div>
              <div className="grid grid-cols-12 py-3 items-baseline">
                <dt className="col-span-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  SPECIFICATION
                </dt>
                <dd className="col-span-7 text-[13px] font-medium text-[#111114]">
                  Standard / Elegant Finish
                </dd>
              </div>
              <div className="grid grid-cols-12 py-3 items-baseline">
                <dt className="col-span-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  LOCATION
                </dt>
                <dd className="col-span-7 text-[13px] font-medium text-[#111114]">
                  Metro Manila
                </dd>
              </div>
            </dl>

            <div>
              <button
                type="button"
                onClick={onInquire}
                className="group inline-flex items-center gap-3 rounded-none bg-[#111114] px-6 py-3.5 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-[#3B1E6D] cursor-pointer"
              >
                <span>Inquire via Messenger</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.25}
                />
              </button>
            </div>
          </motion.div>

          {/* Right Column: 7 cols — Interactive Blueprint-to-Build Wipe Slider */}
          <div className="lg:col-span-7 flex lg:justify-end">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label="Blueprint to built residence comparison slider"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(sliderPos)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              className="relative w-full max-w-[740px] aspect-video overflow-hidden border border-[#111114]/15 bg-white select-none touch-pan-y cursor-ew-resize focus:outline-none"
            >
              {/* Layer 1 (Right / Base): Finished Architectural Build */}
              <img
                src="/images/hero/residence-built.jpg"
                alt="Completed contemporary concrete and glass residence by Yexue Architecture"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
              />

              {/* Layer 2 (Left / Clipped): CAD Blueprint Wireframe */}
              <div
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                  transition: isDragging
                    ? "none"
                    : "clip-path 0.65s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="absolute inset-0 pointer-events-none bg-white"
              >
                <img
                  src="/images/hero/residence-blueprint.jpg"
                  alt="Architectural CAD wireframe elevation of the residence"
                  draggable={false}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Corner Monospace Telemetry Labels */}
              <div className="pointer-events-none absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm border border-[#111114]/15 px-2.5 py-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#111114]">
                  01 // CAD DRAFT
                </span>
              </div>
              <div className="pointer-events-none absolute top-3 right-3 z-10 bg-[#111114]/85 backdrop-blur-sm border border-white/15 px-2.5 py-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white">
                  02 // BUILT REALITY
                </span>
              </div>

              {/* Bottom Drag Hint */}
              <div className="pointer-events-none absolute bottom-3 right-3 z-10 hidden sm:block bg-white/90 backdrop-blur-sm border border-[#111114]/10 px-2.5 py-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#71717A]">
                  DRAG TO COMPARE
                </span>
              </div>

              {/* Vertical Drafting Hairline & Square Handle */}
              <div
                style={{
                  left: `${sliderPos}%`,
                  transition: isDragging
                    ? "none"
                    : "left 0.65s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="pointer-events-none absolute top-0 bottom-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center"
              >
                <div className="h-full w-[1.5px] bg-[#3B1E6D]" />
                <div className="absolute flex h-10 w-10 items-center justify-center rounded-none border border-[#3B1E6D] bg-white text-[#3B1E6D] shadow-sm">
                  <MoveHorizontal className="h-4 w-4" strokeWidth={1.25} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
