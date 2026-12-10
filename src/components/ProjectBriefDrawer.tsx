"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Copy, MessageCircle, ArrowUpRight } from "lucide-react";
import {
  FINISH_TIERS,
  STUDIO_INFO,
  buildMessengerHref,
  formatPhp,
  type FinishTierId,
  type StoreyOption,
} from "@/data/studioData";
import { EASE_ARCH } from "@/lib/motion";

export type BriefDrawerMode = "home-build" | "project" | "general";

export interface ProjectBriefContext {
  title: string;
  categoryLabel: string;
  sqm: number;
  location: string;
  finishName: string;
}

interface ProjectBriefDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  drawerMode?: BriefDrawerMode;
  projectContext?: ProjectBriefContext;
  selectedTierId: FinishTierId;
  onSelectTier: (tierId: FinishTierId) => void;
  sqm: number;
  onChangeSqm: (sqm: number) => void;
  storeys: StoreyOption;
}

const GENERAL_PROJECT_TYPES = [
  "Home Build",
  "Interior Fit-Out",
  "Commercial",
] as const;

export function ProjectBriefDrawer({
  isOpen,
  onClose,
  drawerMode = "general",
  projectContext,
  selectedTierId,
  onSelectTier,
  sqm,
  onChangeSqm,
  storeys,
}: ProjectBriefDrawerProps) {
  const [name, setName] = useState("");
  const [lotLocation, setLotLocation] = useState("");
  const [lotStatus, setLotStatus] = useState<"Owned" | "Acquiring">("Owned");
  const [projectType, setProjectType] =
    useState<(typeof GENERAL_PROJECT_TYPES)[number]>("Home Build");
  const [copied, setCopied] = useState(false);

  const activeTier =
    FINISH_TIERS.find((t) => t.id === selectedTierId) ?? FINISH_TIERS[2];

  const minEstimate = sqm * activeTier.minPerSqm;
  const maxEstimate = sqm * activeTier.maxPerSqm;
  const homeEstimateText = activeTier.isOpenEnded
    ? `${formatPhp(minEstimate)}+`
    : `${formatPhp(minEstimate)} – ${formatPhp(maxEstimate)}`;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const messengerMessage = useMemo(() => {
    const cleanName = name.trim();
    const cleanLoc = lotLocation.trim();

    if (drawerMode === "project" && projectContext) {
      const parts = [
        `Hi Yexue! I'd like to inquire about a project similar to ${projectContext.title} (${projectContext.categoryLabel} · ${sqm} SQM · ${projectContext.finishName}).`,
      ];
      if (cleanLoc) parts.push(`Site Location: ${cleanLoc}.`);
      if (cleanName) parts.push(`Name: ${cleanName}.`);
      return parts.join(" ");
    }

    if (drawerMode === "home-build") {
      const parts = [
        `Hi Yexue! I'd like to request a quote for a ${storeys}-Storey Home Build (${activeTier.name} · ${
          sqm >= 400 ? "400+" : sqm
        } SQM).`,
      ];
      parts.push(
        cleanLoc
          ? `Lot: ${cleanLoc} (${lotStatus}).`
          : `Lot Status: ${lotStatus}.`
      );
      if (cleanName) parts.push(`Name: ${cleanName}.`);
      return parts.join(" ");
    }

    const parts = [
      `Hi Yexue! I'd like to schedule a briefing for a ${projectType} project (${
        sqm >= 400 ? "400+" : sqm
      } SQM).`,
    ];
    if (projectType === "Home Build") {
      parts.push(
        cleanLoc
          ? `Lot: ${cleanLoc} (${lotStatus}).`
          : `Lot Status: ${lotStatus}.`
      );
    } else if (cleanLoc) {
      parts.push(`Site Location: ${cleanLoc}.`);
    }
    if (cleanName) parts.push(`Name: ${cleanName}.`);
    return parts.join(" ");
  }, [
    drawerMode,
    projectContext,
    activeTier.name,
    sqm,
    storeys,
    lotLocation,
    lotStatus,
    name,
    projectType,
  ]);

  const messengerHref = buildMessengerHref(messengerMessage);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(messengerMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Project Brief Drawer"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_ARCH }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111114]/45 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE_ARCH }}
            className="relative z-10 flex h-[100dvh] w-full max-w-lg flex-col justify-between overflow-y-auto rounded-none border-l border-[#111114]/15 bg-white"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#111114]/10 px-6 py-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#3B1E6D]">
                    DIRECT INQUIRY · YEXUE STUDIO
                  </p>
                  <h2 className="mt-1 text-xl font-medium tracking-[-0.02em] text-[#111114]">
                    {drawerMode === "project"
                      ? "Inquire About Similar Build"
                      : drawerMode === "home-build"
                      ? "Home Build Quotation"
                      : "Start a Project"}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project brief"
                  className="flex h-10 w-10 items-center justify-center rounded-none border border-[#111114]/15 text-[#111114] transition-colors hover:border-[#111114] hover:bg-[#F4F4F6] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.25} />
                </button>
              </div>

              {/* Context Summary Block */}
              {drawerMode === "project" && projectContext && (
                <div className="border-b border-[#111114]/10 bg-[#F4F4F6] px-6 py-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      REFERENCE PROJECT
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#3B1E6D]">
                      {projectContext.categoryLabel}
                    </span>
                  </div>

                  <p className="text-[16px] font-medium tracking-[-0.02em] text-[#111114]">
                    {projectContext.title}
                  </p>

                  <dl className="grid grid-cols-3 gap-2 border-t border-[#111114]/10 pt-3 font-mono text-[10px] uppercase tracking-[0.12em]">
                    <div>
                      <dt className="text-[#71717A]">FINISH</dt>
                      <dd className="mt-0.5 text-[#111114]">
                        {projectContext.finishName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#71717A]">AREA</dt>
                      <dd className="mt-0.5 text-[#111114]">{sqm} SQM</dd>
                    </div>
                    <div>
                      <dt className="text-[#71717A]">LOCATION</dt>
                      <dd className="mt-0.5 text-[#111114] truncate">
                        {projectContext.location}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {drawerMode === "home-build" && (
                <div className="border-b border-[#111114]/10 bg-[#F4F4F6] px-6 py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      HOME BUILD SPECIFICATION
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B1E6D]">
                      {storeys}-STOREY · {sqm >= 400 ? "400+" : sqm} SQM
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-4 gap-1">
                    {FINISH_TIERS.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => onSelectTier(tier.id)}
                        className={`rounded-none border py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                          tier.id === selectedTierId
                            ? "border-[#3B1E6D] bg-[#3B1E6D] text-white"
                            : "border-[#111114]/15 bg-white text-[#71717A] hover:text-[#111114]"
                        }`}
                      >
                        {tier.shortName}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 flex items-baseline justify-between border-t border-[#111114]/10 pt-3">
                    <div>
                      <span className="text-[13px] font-medium text-[#111114]">
                        {activeTier.name}
                      </span>
                      <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-[#71717A]">
                        Home construction est.
                      </span>
                    </div>
                    <span className="font-mono text-[13px] font-medium text-[#111114] tabular-nums">
                      {homeEstimateText}
                    </span>
                  </div>
                </div>
              )}

              {drawerMode === "general" && (
                <div className="border-b border-[#111114]/10 bg-[#F4F4F6] px-6 py-5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                    PROJECT TYPE
                  </span>
                  <div className="mt-2.5 grid grid-cols-3 gap-1">
                    {GENERAL_PROJECT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={`rounded-none border py-2 px-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                          projectType === type
                            ? "border-[#3B1E6D] bg-[#3B1E6D] text-white"
                            : "border-[#111114]/15 bg-white text-[#71717A] hover:text-[#111114]"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Minimal Details + Messenger Preview */}
              <div className="px-6 py-6 space-y-5">
                {/* Target Floor Area */}
                <div>
                  <label
                    htmlFor="drawer-sqm"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]"
                  >
                    TARGET FLOOR AREA (SQM)
                  </label>
                  <input
                    id="drawer-sqm"
                    type="number"
                    min={20}
                    max={2000}
                    value={sqm}
                    onChange={(e) =>
                      onChangeSqm(Math.max(20, Number(e.target.value) || 40))
                    }
                    className="mt-1.5 w-full rounded-none border-b border-[#111114]/20 bg-transparent py-2 text-[15px] text-[#111114] focus:border-[#3B1E6D] focus:outline-none"
                  />
                </div>

                {/* Name */}
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    placeholder="Juan Dela Cruz"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-none border-b border-[#111114]/20 bg-transparent py-2 text-[15px] text-[#111114] placeholder:text-[#71717A]/50 focus:border-[#3B1E6D] focus:outline-none"
                  />
                </div>

                {/* Site / Lot Location */}
                <div>
                  <label
                    htmlFor="brief-location"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]"
                  >
                    SITE / LOT LOCATION
                  </label>
                  <input
                    id="brief-location"
                    type="text"
                    placeholder="Metro Manila / Tagaytay"
                    value={lotLocation}
                    onChange={(e) => setLotLocation(e.target.value)}
                    className="mt-1.5 w-full rounded-none border-b border-[#111114]/20 bg-transparent py-2 text-[15px] text-[#111114] placeholder:text-[#71717A]/50 focus:border-[#3B1E6D] focus:outline-none"
                  />
                </div>

                {/* Lot Status (shown for Home Builds) */}
                {(drawerMode === "home-build" ||
                  (drawerMode === "general" && projectType === "Home Build")) && (
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      LOT STATUS
                    </span>
                    <div className="mt-2 grid grid-cols-2 border border-[#111114]/15">
                      {(["Owned", "Acquiring"] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setLotStatus(status)}
                          className={`rounded-none py-2.5 text-[13px] font-medium transition-colors cursor-pointer ${
                            lotStatus === status
                              ? "bg-[#111114] text-white"
                              : "bg-white text-[#71717A] hover:text-[#111114]"
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ready-to-send Messenger Brief Preview */}
                <div className="border border-[#111114]/10 bg-[#F4F4F6]/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      MESSENGER BRIEF PREVIEW
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#3B1E6D] hover:text-[#111114] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3" strokeWidth={1.5} />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" strokeWidth={1.5} />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#111114]/85">
                    {messengerMessage}
                  </p>
                </div>

                {/* Direct Messenger CTA */}
                <a
                  href={messengerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCopyBrief}
                  className="group flex w-full items-center justify-between rounded-none bg-[#3B1E6D] px-6 py-4 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-[#111114]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                    <span>Message Yexue on Messenger</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.25}
                  />
                </a>
              </div>
            </div>

            {/* Direct Studio Line */}
            <div className="border-t border-[#111114]/10 px-6 py-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
              <span>DIRECT LINE:</span>
              <a
                href={STUDIO_INFO.phoneHref}
                className="text-[#111114] hover:text-[#3B1E6D]"
              >
                {STUDIO_INFO.phoneDisplay}
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
