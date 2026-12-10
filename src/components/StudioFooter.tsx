"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studioData";
import { YexueLogo } from "./YexueLogo";

interface StudioFooterProps {
  onScheduleBriefing: () => void;
}

export function StudioFooter({ onScheduleBriefing }: StudioFooterProps) {
  return (
    <footer id="studio" className="bg-[#111114] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          {/* Left: Headline + Single CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <YexueLogo className="w-7 h-7" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                {STUDIO_INFO.brandShort} · {STUDIO_INFO.tagline}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-white">
              Build Smart. Build with Yexue.
            </h2>

            <div>
              <button
                type="button"
                onClick={onScheduleBriefing}
                className="group inline-flex items-center gap-3 rounded-none border border-white/25 bg-transparent px-6 py-3.5 text-[13px] font-medium text-white transition-colors duration-300 hover:border-[#3B1E6D] hover:bg-[#3B1E6D] cursor-pointer"
              >
                <span>Schedule a Design Briefing</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.25}
                />
              </button>
            </div>
          </div>

          {/* Right: Monospace Contact Grid */}
          <div className="lg:col-span-5">
            <dl className="divide-y divide-white/10 border-t border-b border-white/10">
              <div className="grid grid-cols-12 py-3.5 items-baseline gap-2">
                <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                  PHONE:
                </dt>
                <dd className="col-span-8 font-mono text-[12px] tracking-[0.06em] text-white">
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="transition-colors hover:text-[#B9A3E3]"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="grid grid-cols-12 py-3.5 items-baseline gap-2">
                <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                  EMAIL:
                </dt>
                <dd className="col-span-8 font-mono text-[12px] tracking-[0.04em] text-white break-all">
                  <a
                    href={STUDIO_INFO.emailHref}
                    className="transition-colors hover:text-[#B9A3E3]"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </dd>
              </div>

              <div className="grid grid-cols-12 py-3.5 items-baseline gap-2">
                <dt className="col-span-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                  STUDIO:
                </dt>
                <dd className="col-span-8 font-mono text-[12px] tracking-[0.04em] text-white">
                  {STUDIO_INFO.location}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10 pt-6">
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/50">
            © 2026 Yexue Architecture · Design | Build
          </p>
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/40">
            {STUDIO_INFO.motto}
          </p>
        </div>
      </div>
    </footer>
  );
}

