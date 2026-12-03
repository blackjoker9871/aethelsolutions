"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useViewportVideo } from "@/hooks/useViewportVideo";

// Enterprise Client Logos for continuous marquee
const BrandLogos = [
  {
    name: "Macy's",
    svg: (
      <svg className="h-6 w-auto fill-white opacity-85 hover:opacity-100 transition-opacity" viewBox="0 0 120 30">
        <path d="M12 2l2.6 7.9h8.3l-6.7 4.9 2.6 7.9L12 17.8l-6.8 4.9 2.6-7.9-6.7-4.9h8.3z" />
        <text x="28" y="21" fontFamily="sans-serif" fontSize="18" fontWeight="bold" letterSpacing="0.05em">macy*s</text>
      </svg>
    ),
  },
  {
    name: "UnitedHealthcare",
    svg: (
      <svg className="h-7 w-auto fill-white opacity-85 hover:opacity-100 transition-opacity" viewBox="0 0 170 32">
        <path d="M6 6v13c0 3 2.5 5.5 5.5 5.5s5.5-2.5 5.5-5.5V6h-3v13c0 1.4-1.1 2.5-2.5 2.5S9 20.4 9 19V6H6z" />
        <path d="M14 10h10v3H14z" />
        <path d="M14 16h10v3H14z" />
        <text x="32" y="16" fontFamily="sans-serif" fontSize="12" fontWeight="bold">United</text>
        <text x="32" y="26" fontFamily="sans-serif" fontSize="10" fontWeight="500">Healthcare</text>
      </svg>
    ),
  },
  {
    name: "Aetna",
    svg: (
      <svg className="h-6 w-auto fill-white opacity-85 hover:opacity-100 transition-opacity" viewBox="0 0 110 30">
        <path d="M8 8c-3.3 0-6 2.7-6 6 0 4.5 6 9 6 9s6-4.5 6-9c0-3.3-2.7-6-6-6z" />
        <text x="22" y="21" fontFamily="sans-serif" fontSize="19" fontWeight="bold" letterSpacing="-0.04em">aetna</text>
      </svg>
    ),
  },
  {
    name: "Cigna Healthcare",
    svg: (
      <svg className="h-7 w-auto fill-white opacity-85 hover:opacity-100 transition-opacity" viewBox="0 0 140 30">
        <circle cx="10" cy="15" r="7" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <path d="M10 6v9l5 4" stroke="currentColor" strokeWidth="2" fill="none" />
        <text x="26" y="17" fontFamily="sans-serif" fontSize="13" fontWeight="bold">cigna</text>
        <text x="26" y="25" fontFamily="sans-serif" fontSize="7" fontWeight="bold" letterSpacing="0.1em">HEALTHCARE</text>
      </svg>
    ),
  },
  {
    name: "Anthem",
    svg: (
      <svg className="h-6 w-auto fill-white opacity-85 hover:opacity-100 transition-opacity" viewBox="0 0 130 30">
        <text x="5" y="20" fontFamily="sans-serif" fontSize="16" fontWeight="bold">Anthem</text>
        <path d="M80 12h8v8h-8z" />
        <path d="M94 15c-1.5-2-4-2-5 0s1.5 5 5 7c3.5-2 6-5 5-7s-3.5-2-5 0z" />
      </svg>
    ),
  },
  {
    name: "CVS Pharmacy",
    svg: (
      <svg className="h-6 w-auto fill-white opacity-85 hover:opacity-100 transition-opacity" viewBox="0 0 160 30">
        <path d="M8 10c-2-2-5-2-7 0s-2 5 0 7l7 7 7-7c2-2 2-5 0-7s-5-2-7 0z" />
        <text x="22" y="20" fontFamily="sans-serif" fontSize="15" fontWeight="bold" letterSpacing="-0.02em">CVS pharmacy</text>
      </svg>
    ),
  },
];

const BLUEPRINT_OPTIONS = [
  {
    code: "01",
    label: "Architecture Showcase",
    hint: "End-to-end blueprints",
    href: "#architecture",
    isRoute: false,
  },
  {
    code: "02",
    label: "17 Engineering Practices",
    hint: "AI, Core IT & Advisory",
    href: "#practices",
    isRoute: false,
  },
  {
    code: "03",
    label: "Why Automation",
    hint: "Bottleneck elimination",
    href: "#why-automation",
    isRoute: false,
  },
  {
    code: "04",
    label: "Project Case Studies",
    hint: "Live deployed builds",
    href: "/work",
    isRoute: true,
  },
] as const;

export function SpartanHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);
  const [blueprintsOpen, setBlueprintsOpen] = useState(false);

  useViewportVideo(sectionRef, videoRef, 0.15);

  useEffect(() => {
    if (!blueprintsOpen) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !dropdownRef.current?.contains(target) &&
        !mobileDropdownRef.current?.contains(target)
      ) {
        setBlueprintsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBlueprintsOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [blueprintsOpen]);

  const scrollToSection = (hash: string) => {
    setBlueprintsOpen(false);
    const id = hash.replace(/^#/, "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-clip [contain:layout_paint] bg-[#eef0f2] select-none font-sans"
    >
      {/* 1. BACKGROUND FULL-SCREEN CONTENT-AWARE VIDEO (DESKTOP & MOBILE OPTIMIZED) */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none overflow-clip isolate">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={(e) => {
            e.currentTarget.pause();
          }}
          poster="/images/hero-handshake-poster.jpg"
          className="w-full h-full object-cover object-center transition-opacity duration-700 transform-gpu will-change-transform"
        >
          {/* Mobile vertical portrait video (9:16) */}
          <source src="/videos/hero-mobile.mp4" media="(max-width: 767px)" type="video/mp4" />
          {/* Desktop widescreen landscape video (16:9) */}
          <source src="/videos/hero-desktop.mp4" media="(min-width: 768px)" type="video/mp4" />
          {/* Default fallback */}
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* CONTENT-AWARE GRADIENT MASKS (Guarantees 100% Text Legibility) */}
        {/* Desktop Left-Weighted Gradient Mask for Headline & CTA */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#eef0f2]/95 via-[#eef0f2]/70 to-transparent" />

        {/* Mobile Top-Weighted Gradient Mask (Protects top 38% header & headline) */}
        <div className="md:hidden absolute top-0 inset-x-0 h-[40%] bg-gradient-to-b from-[#eef0f2] via-[#eef0f2]/80 to-transparent" />

        {/* Top atmospheric soft glow for floating navigation */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#eef0f2] via-[#eef0f2]/50 to-transparent" />

        {/* Dark bottom vignette for high-contrast client logos */}
        <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
      </div>

      {/* 2A. DEDICATED DESKTOP HERO CONTENT (hidden on mobile) */}
      <div className="hidden md:flex relative z-30 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex-1 items-center justify-between gap-8 py-8 lg:py-12 my-auto">
        <div className="max-w-2xl text-left">
          <h1 className="text-[52px] lg:text-[70px] xl:text-[78px] font-bold tracking-[-0.035em] leading-[1.03]">
            <span className="text-neutral-400 block mb-0.5 font-semibold">Human vision.</span>
            <span className="text-[#1a1a1a] block font-bold">Autonomous execution.</span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[16px] lg:text-[18px] text-neutral-600 font-normal leading-relaxed max-w-lg">
            Let AI handle the repetitive computing and heavy lifting while your team directs strategy. Built for seamless human-in-the-loop collaboration.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3.5 bg-[#1a1a1a] hover:bg-[#282828] text-white rounded-2xl p-1.5 pr-6 shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_6px_25px_rgba(0,0,0,0.25)] transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-[12px] bg-white flex items-center justify-center text-[#1a1a1a] shadow-sm">
                <svg
                  className="w-4 h-4 translate-x-0.5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.8}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span className="text-[15px] font-semibold tracking-tight text-white">
                Start Co-Building
              </span>
            </Link>

            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setBlueprintsOpen((prev) => !prev)}
                aria-expanded={blueprintsOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-2 text-[14px] sm:text-[15px] font-semibold text-neutral-700 hover:text-black px-4 py-2.5 rounded-xl hover:bg-white/75 transition-colors cursor-pointer"
              >
                <span>Explore Blueprints</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${blueprintsOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {blueprintsOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-72 rounded-2xl bg-white border border-black/[0.08] shadow-[0_18px_40px_rgba(0,0,0,0.12)] p-2 z-50"
                >
                  {BLUEPRINT_OPTIONS.map((item) =>
                    item.isRoute ? (
                      <Link
                        key={item.code}
                        href={item.href}
                        onClick={() => setBlueprintsOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 hover:bg-[#eef0f2] transition-colors group"
                      >
                        <div>
                          <div className="text-[13px] font-semibold text-[#1a1a1a]">
                            <span className="font-mono text-[11px] text-neutral-400 mr-2">
                              {item.code}
                            </span>
                            {item.label}
                          </div>
                          <div className="text-[11px] text-neutral-500 pl-6">
                            {item.hint}
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#1a1a1a] shrink-0" />
                      </Link>
                    ) : (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => scrollToSection(item.href)}
                        className="w-full text-left flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 hover:bg-[#eef0f2] transition-colors group cursor-pointer"
                      >
                        <div>
                          <div className="text-[13px] font-semibold text-[#1a1a1a]">
                            <span className="font-mono text-[11px] text-neutral-400 mr-2">
                              {item.code}
                            </span>
                            {item.label}
                          </div>
                          <div className="text-[11px] text-neutral-500 pl-6">
                            {item.hint}
                          </div>
                        </div>
                        <span className="text-xs text-neutral-400 group-hover:text-[#1a1a1a] shrink-0">
                          ↓
                        </span>
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2B. DEDICATED SEPARATE MOBILE HERO LAYOUT (visible only on mobile) */}
      <div className="md:hidden relative z-30 w-full px-5 pt-6 pb-4 flex-1 flex flex-col justify-start">
        <div className="max-w-xs text-left">
          <h1 className="text-[32px] sm:text-[36px] font-bold tracking-[-0.035em] leading-[1.08]">
            <span className="text-neutral-400 block font-semibold">Human vision.</span>
            <span className="text-[#1a1a1a] block font-bold">Autonomous execution.</span>
          </h1>

          <p className="mt-2.5 text-[13px] text-neutral-600 font-normal leading-snug max-w-[260px]">
            Let AI handle the heavy computing while your team directs strategy.
          </p>

          <div className="mt-3.5 flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#1a1a1a] active:bg-[#282828] text-white rounded-xl py-2 px-3.5 shadow-md transition-all cursor-pointer"
            >
              <div className="w-6 h-6 rounded-[7px] bg-white flex items-center justify-center text-[#1a1a1a] shadow-xs">
                <svg
                  className="w-3 h-3 translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span className="text-[13px] font-semibold tracking-tight text-white">
                Start Co-Building
              </span>
            </Link>

            <div ref={mobileDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setBlueprintsOpen((prev) => !prev)}
                aria-expanded={blueprintsOpen}
                className="inline-flex items-center gap-1 text-[12.5px] font-medium text-neutral-700 active:text-black py-2 px-1 cursor-pointer"
              >
                <span>Blueprints</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${blueprintsOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {blueprintsOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-white border border-black/[0.08] shadow-[0_18px_40px_rgba(0,0,0,0.14)] p-2 z-50">
                  {BLUEPRINT_OPTIONS.map((item) =>
                    item.isRoute ? (
                      <Link
                        key={item.code}
                        href={item.href}
                        onClick={() => setBlueprintsOpen(false)}
                        className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-[#eef0f2] text-[12.5px] font-semibold text-[#1a1a1a]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                      </Link>
                    ) : (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => scrollToSection(item.href)}
                        className="w-full text-left flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-[#eef0f2] text-[12.5px] font-semibold text-[#1a1a1a] cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <span className="text-neutral-500">↓</span>
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4. BOTTOM METRIC & FULL-WIDTH CLIENT LOGO TICKER */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 pb-3.5 sm:pb-6 pt-1 sm:pt-2 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-6 lg:gap-10">
        {/* Left Trust Statement */}
        <div className="shrink-0 max-w-xs sm:max-w-sm">
          <p className="text-[11px] sm:text-[13px] text-white/90 font-medium leading-relaxed drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
            +2,400 active workflows where human intuition and autonomous AI collaborate seamlessly.
          </p>
        </div>

        {/* Right Logo Marquee */}
        <div className="w-full lg:max-w-3xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
          <div className="animate-ticker flex items-center gap-10 sm:gap-14 py-1">
            {/* Repeat list twice for smooth seamless loop */}
            {[...BrandLogos, ...BrandLogos].map((brand, idx) => (
              <div
                key={`${brand.name}-${idx}`}
                className="shrink-0 flex items-center justify-center h-8 transition-transform hover:scale-105"
                title={brand.name}
              >
                {brand.svg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
