"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Box,
  BrickWall,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Crown,
  DoorOpen,
  Gem,
  Grid2X2,
  HardHat,
  Layers,
  LayoutGrid,
  Paintbrush,
  Ruler,
  ShieldCheck,
  Zap,
} from "lucide-react";
import {
  BUILD_SCOPE_ITEMS,
  FINISH_TIERS,
  estimateTimelineMonths,
  formatCompactMillions,
  formatPhp,
  type FinishTierId,
  type StoreyOption,
} from "@/data/studioData";
import { EASE_ARCH, VIEWPORT_ONCE, fadeUpArch } from "@/lib/motion";

interface CostExplorerProps {
  selectedTierId: FinishTierId;
  onSelectTier: (tierId: FinishTierId) => void;
  sqm: number;
  onChangeSqm: (sqm: number) => void;
  storeys: StoreyOption;
  onChangeStoreys: (storeys: StoreyOption) => void;
  onRequestQuotation: () => void;
}

const STOREY_OPTIONS: StoreyOption[] = [1, 2, 3];

const TIER_ICONS: Record<FinishTierId, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  bare: Box,
  standard: LayoutGrid,
  elegant: Crown,
  luxury: Gem,
};

const SCOPE_ICONS = [HardHat, Paintbrush, Zap, ClipboardCheck];

export function CostExplorer({
  selectedTierId,
  onSelectTier,
  sqm,
  onChangeSqm,
  storeys,
  onChangeStoreys,
  onRequestQuotation,
}: CostExplorerProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [specTab, setSpecTab] = useState<"specs" | "scope">("specs");

  const activeTier =
    FINISH_TIERS.find((t) => t.id === selectedTierId) ?? FINISH_TIERS[2];

  const minEstimate = sqm * activeTier.minPerSqm;
  const maxEstimate = sqm * activeTier.maxPerSqm;

  const formattedEstimate = activeTier.isOpenEnded
    ? `${formatPhp(minEstimate)}+`
    : `${formatPhp(minEstimate)} – ${formatPhp(maxEstimate)}`;

  const timelineText = estimateTimelineMonths(sqm, storeys);

  const specRows = [
    { label: "WALLS", value: activeTier.specs.walls, Icon: BrickWall },
    { label: "FLOORING", value: activeTier.specs.flooring, Icon: Grid2X2 },
    { label: "CEILING", value: activeTier.specs.ceiling, Icon: Layers },
    { label: "OPENINGS", value: activeTier.specs.openings, Icon: DoorOpen },
  ];

  return (
    <section
      id="cost-guide"
      className="scroll-mt-20 border-b border-[#111114]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          variants={fadeUpArch}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3B1E6D]">
              2026 HOME BUILD COST CALCULATOR · TRANSPARENT PRICING
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.03em] text-[#111114]">
              Build Smart. Build with Yexue.
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[#71717A]">
            Select your finish standard, floor area, and storeys for an instant
            construction estimate.
          </p>
        </motion.div>

        {/* Top Control Bar: 4 Selectable Finish Tier Tabs with Icons & Live Comparative Totals */}
        <div
          role="tablist"
          aria-label="Finish Tiers"
          className="grid grid-cols-2 lg:grid-cols-4 border border-[#111114]/15 bg-white"
        >
          {FINISH_TIERS.map((tier, idx) => {
            const isActive = tier.id === activeTier.id;
            const TierIcon = TIER_ICONS[tier.id];
            const tierMin = sqm * tier.minPerSqm;
            const tierMax = sqm * tier.maxPerSqm;
            const compactTotal = tier.isOpenEnded
              ? `${formatCompactMillions(tierMin)}+`
              : `${formatCompactMillions(tierMin)} – ${formatCompactMillions(
                  tierMax
                )}`;

            return (
              <button
                key={tier.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectTier(tier.id)}
                className={`relative flex flex-col items-start justify-between p-4 sm:p-5 text-left transition-colors cursor-pointer ${
                  idx % 2 === 0 ? "border-r border-[#111114]/10" : ""
                } ${idx < 2 ? "border-b lg:border-b-0 border-[#111114]/10" : ""} ${
                  idx < 3 ? "lg:border-r lg:border-[#111114]/10" : ""
                } ${
                  isActive
                    ? "bg-[#F4F4F6]/85 text-[#111114]"
                    : "bg-white text-[#71717A] hover:bg-[#F4F4F6]/40 hover:text-[#111114]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-tier-indicator"
                    transition={{ duration: 0.35, ease: EASE_ARCH }}
                    className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#3B1E6D]"
                  />
                )}

                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-2 text-[14px] sm:text-[15px] font-medium tracking-[-0.02em] ${
                      isActive ? "text-[#3B1E6D]" : "text-[#111114]"
                    }`}
                  >
                    <TierIcon className="h-4 w-4 shrink-0" strokeWidth={1.25} />
                    <span>{tier.name}</span>
                  </span>
                  {tier.popular && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#3B1E6D]">
                      <span className="h-1.5 w-1.5 bg-[#3B1E6D]" />
                      Popular
                    </span>
                  )}
                </div>

                <span className="mt-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                  {tier.rateLabel}
                </span>

                <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#111114] tabular-nums">
                  EST: {compactTotal}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-b border-[#111114]/15">
          {/* Left: Visual Preview */}
          <div className="lg:col-span-6 relative border-b lg:border-b-0 lg:border-r border-[#111114]/10 bg-[#F4F4F6] overflow-hidden">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] sm:min-h-[380px] w-full">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTier.image}
                  src={activeTier.image}
                  alt={`${activeTier.name} architectural elevation`}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_ARCH }}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </AnimatePresence>

              {/* Minimal Architectural Spec Overlay Tag */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-[#111114]/15 px-3 py-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#3B1E6D]">
                  {activeTier.name} · {storeys}-STOREY ·{" "}
                  {sqm >= 400 ? "400+" : sqm} SQM
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#111114]">
                  {activeTier.rateLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Live Estimator + Transparency Metrics + Collapsible Specs */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white p-5 sm:p-8 lg:p-10">
            <div>
              {/* Floor Area + Storeys Controls */}
              <div className="pb-6 border-b border-[#111114]/10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <label
                      htmlFor="sqm-slider"
                      className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]"
                    >
                      TARGET FLOOR AREA
                    </label>
                    <div className="mt-1 font-mono text-[20px] sm:text-[22px] font-medium tracking-[-0.02em] text-[#111114] tabular-nums">
                      {sqm >= 400 ? "400+" : sqm} SQM
                    </div>
                  </div>

                  {/* Storeys Segmented Selector */}
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A] mb-1.5">
                      STOREYS
                    </span>
                    <div className="inline-flex border border-[#111114]/15">
                      {STOREY_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onChangeStoreys(opt)}
                          className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                            opt < 3 ? "border-r border-[#111114]/10" : ""
                          } ${
                            storeys === opt
                              ? "bg-[#111114] text-white"
                              : "bg-white text-[#71717A] hover:text-[#111114]"
                          }`}
                        >
                          {opt}F
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <input
                    id="sqm-slider"
                    type="range"
                    min={60}
                    max={400}
                    step={5}
                    value={sqm}
                    onChange={(e) => onChangeSqm(Number(e.target.value))}
                    className="yexue-slider"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                    <span>60 SQM</span>
                    <span>230 SQM</span>
                    <span>400+ SQM</span>
                  </div>
                </div>
              </div>

              {/* Estimated Build Range + 3-Col Transparency Bar */}
              <div className="py-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                  ESTIMATED BUILD RANGE
                </p>
                <motion.div
                  key={`${activeTier.id}-${sqm}`}
                  initial={{ opacity: 0.65, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE_ARCH }}
                  className="mt-2 text-[28px] sm:text-[36px] font-medium leading-tight tracking-[-0.03em] text-[#111114] tabular-nums"
                >
                  {formattedEstimate}
                </motion.div>

                <div className="mt-4 grid grid-cols-3 border border-[#111114]/10 bg-[#F4F4F6]/60 divide-x divide-[#111114]/10">
                  <div className="p-2.5 sm:p-3">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#71717A]">
                      <Ruler className="h-3 w-3 text-[#3B1E6D]" strokeWidth={1.25} />
                      <span>RATE / SQM</span>
                    </p>
                    <p className="mt-1 font-mono text-[10px] sm:text-[11px] text-[#111114] truncate">
                      {activeTier.rateLabel.replace(" / sqm", "")}
                    </p>
                  </div>
                  <div className="p-2.5 sm:p-3">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#71717A]">
                      <Clock className="h-3 w-3 text-[#3B1E6D]" strokeWidth={1.25} />
                      <span>DURATION</span>
                    </p>
                    <p className="mt-1 font-mono text-[10px] sm:text-[11px] text-[#111114]">
                      {timelineText}
                    </p>
                  </div>
                  <div className="p-2.5 sm:p-3">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#71717A]">
                      <ShieldCheck
                        className="h-3 w-3 text-[#3B1E6D]"
                        strokeWidth={1.25}
                      />
                      <span>BILLING</span>
                    </p>
                    <p className="mt-1 font-mono text-[10px] sm:text-[11px] text-[#111114]">
                      Milestone
                    </p>
                  </div>
                </div>
              </div>

              {/* Collapsible Finish Specifications & Build Scope (Hidden by Default) */}
              <div className="border-t border-[#111114]/10">
                <button
                  type="button"
                  onClick={() => setDetailsOpen((prev) => !prev)}
                  aria-expanded={detailsOpen}
                  className="flex w-full items-center justify-between py-4 text-left transition-colors hover:text-[#3B1E6D] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#111114]">
                    <Layers className="h-3.5 w-3.5 text-[#3B1E6D]" strokeWidth={1.25} />
                    <span>View Finish Specifications &amp; Build Scope</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#71717A] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      detailsOpen ? "rotate-180 text-[#3B1E6D]" : ""
                    }`}
                    strokeWidth={1.25}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {detailsOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_ARCH }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4">
                        <div className="flex border-b border-[#111114]/10">
                          <button
                            type="button"
                            onClick={() => setSpecTab("specs")}
                            className={`py-2.5 pr-5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                              specTab === "specs"
                                ? "text-[#3B1E6D] border-b-2 border-[#3B1E6D]"
                                : "text-[#71717A] hover:text-[#111114]"
                            }`}
                          >
                            Finish Specifications
                          </button>
                          <button
                            type="button"
                            onClick={() => setSpecTab("scope")}
                            className={`py-2.5 px-5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                              specTab === "scope"
                                ? "text-[#3B1E6D] border-b-2 border-[#3B1E6D]"
                                : "text-[#71717A] hover:text-[#111114]"
                            }`}
                          >
                            Build Scope &amp; Notes
                          </button>
                        </div>

                        <AnimatePresence mode="wait">
                          {specTab === "specs" ? (
                            <motion.dl
                              key={`specs-${activeTier.id}`}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.25, ease: EASE_ARCH }}
                              className="divide-y divide-[#111114]/10"
                            >
                              {specRows.map(({ label, value, Icon }) => (
                                <div
                                  key={label}
                                  className="grid grid-cols-12 gap-3 py-3 items-center"
                                >
                                  <dt className="col-span-5 sm:col-span-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                                    <Icon
                                      className="h-3.5 w-3.5 shrink-0 text-[#3B1E6D]"
                                      strokeWidth={1.25}
                                    />
                                    <span>{label}</span>
                                  </dt>
                                  <dd className="col-span-7 sm:col-span-8 text-[13px] sm:text-[13.5px] text-[#111114]">
                                    {value}
                                  </dd>
                                </div>
                              ))}
                            </motion.dl>
                          ) : (
                            <motion.div
                              key="build-scope"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.25, ease: EASE_ARCH }}
                            >
                              <dl className="divide-y divide-[#111114]/10">
                                {BUILD_SCOPE_ITEMS.map((item, idx) => {
                                  const ScopeIcon = SCOPE_ICONS[idx] ?? HardHat;
                                  return (
                                    <div
                                      key={item.label}
                                      className="grid grid-cols-12 gap-3 py-3 items-center"
                                    >
                                      <dt className="col-span-5 sm:col-span-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
                                        <ScopeIcon
                                          className="h-3.5 w-3.5 shrink-0 text-[#3B1E6D]"
                                          strokeWidth={1.25}
                                        />
                                        <span>{item.label}</span>
                                      </dt>
                                      <dd className="col-span-7 sm:col-span-8 text-[12.5px] sm:text-[13px] text-[#111114]">
                                        {item.value}
                                      </dd>
                                    </div>
                                  );
                                })}
                              </dl>
                              <p className="pt-2 pb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
                                Estimated construction cost only. Excludes lot
                                acquisition, permit fees, and loose furniture.
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Direct Quotation Action */}
            <div className="pt-4 border-t border-[#111114]/10">
              <button
                type="button"
                onClick={onRequestQuotation}
                className="group flex w-full items-center justify-between rounded-none bg-[#111114] px-6 py-4 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-[#3B1E6D] cursor-pointer"
              >
                <span>Request Detailed Quotation for This Tier</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.25}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
