"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { YexueLogo } from "./YexueLogo";
import { EASE_ARCH } from "@/lib/motion";

interface HeaderProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "2026 Cost Guide", href: "/#cost-guide" },
  { label: "Process", href: "/#process" },
  { label: "Studio", href: "/#studio" },
];

export function Header({ onStartProject }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16 bg-white/90 backdrop-blur-md border-b border-[#111114]/10">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Left: Brand Mark */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Yexue Architecture Home"
        >
          <YexueLogo className="w-8 h-8 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#3B1E6D]">
              YEXUE
            </span>
            <span className="hidden sm:inline text-[11px] font-light uppercase tracking-[0.18em] text-[#111114]">
              Architecture
            </span>
            <span className="sm:hidden text-[10px] font-light uppercase tracking-[0.14em] text-[#71717A]">
              Design | Build
            </span>
          </div>
        </Link>

        {/* Center: 4 Concise Links */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isProjectsActive =
              link.href === "/projects" && pathname.startsWith("/projects");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative py-1 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                  isProjectsActive
                    ? "text-[#3B1E6D]"
                    : "text-[#111114]/80 hover:text-[#111114]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#3B1E6D] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isProjectsActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden sm:inline-flex items-center justify-center rounded-none bg-[#111114] px-4 py-2.5 text-[12px] font-medium tracking-[0.02em] text-white transition-colors duration-300 hover:bg-[#3B1E6D] active:scale-[0.99] cursor-pointer"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={onStartProject}
            className="sm:hidden inline-flex items-center justify-center rounded-none bg-[#111114] px-3 py-2 text-[11px] font-medium text-white transition-colors hover:bg-[#3B1E6D] cursor-pointer"
          >
            Start
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-none border border-[#111114]/10 text-[#111114] transition-colors hover:bg-[#F4F4F6] cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.25} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.25} />
            )}
          </button>
        </div>
      </div>

      {/* Scroll-Linked Architectural Hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#3B1E6D] pointer-events-none"
      />

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_ARCH }}
            className="md:hidden border-b border-[#111114]/10 bg-white/95 backdrop-blur-md"
          >
            <nav className="flex flex-col divide-y divide-[#111114]/10 px-4">
              {NAV_LINKS.map((link, idx) => {
                const isProjectsActive =
                  link.href === "/projects" && pathname.startsWith("/projects");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between py-4 text-[15px] font-medium tracking-[-0.02em] ${
                      isProjectsActive
                        ? "text-[#3B1E6D]"
                        : "text-[#111114] active:text-[#3B1E6D]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onStartProject();
                  }}
                  className="w-full rounded-none bg-[#111114] py-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#3B1E6D]"
                >
                  Start a Project
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
