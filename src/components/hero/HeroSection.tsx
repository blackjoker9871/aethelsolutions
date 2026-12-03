"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { analytics } from "@/lib/analytics";

const PARTNER_LOGOS = [
  {
    name: "macy's",
    node: (
      <span className="font-serif text-lg tracking-wider font-extrabold flex items-center gap-1">
        <span className="text-sm">★</span> macy&apos;s
      </span>
    ),
  },
  {
    name: "United Healthcare",
    node: (
      <div className="flex items-center gap-1.5 font-sans font-bold text-xs sm:text-sm tracking-tight">
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M4 4h4v16H4V4zm6 6h4v10h-4V10zm6-4h4v14h-4V6z" />
        </svg>
        <div className="flex flex-col leading-none text-left">
          <span className="text-[11px] font-semibold">United</span>
          <span className="text-[13px] font-extrabold tracking-tight">Healthcare</span>
        </div>
      </div>
    ),
  },
  {
    name: "aetna",
    node: (
      <div className="flex items-center gap-1.5 font-sans font-bold text-base sm:text-lg tracking-tight">
        <span className="text-sm">♥</span>
        <span>aetna</span>
      </div>
    ),
  },
  {
    name: "cigna",
    node: (
      <div className="flex items-center gap-1.5 font-sans font-bold text-base tracking-tight">
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2L15 9H22L16.5 13.5L18.5 21L12 16.5L5.5 21L7.5 13.5L2 9H9L12 2Z" />
        </svg>
        <span className="font-serif italic font-extrabold text-lg">cigna</span>
      </div>
    ),
  },
  {
    name: "Anthem",
    node: (
      <div className="flex items-center gap-1.5 font-sans font-bold text-sm sm:text-base tracking-tight">
        <span className="font-extrabold text-base tracking-tighter">Anthem</span>
        <span className="text-xs px-1 py-0.5 rounded-sm bg-white/20 font-mono">✚</span>
      </div>
    ),
  },
  {
    name: "CVS pharmacy",
    node: (
      <div className="flex items-center gap-1.5 font-sans font-bold text-xs sm:text-sm tracking-tight">
        <span className="text-sm">♥</span>
        <span className="font-extrabold tracking-wider">CVS</span>
        <span className="font-normal text-xs text-white/80">pharmacy</span>
      </div>
    ),
  },
];

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[920px] lg:h-screen lg:max-h-[1050px] w-full flex flex-col justify-between pt-24 sm:pt-28 pb-8 overflow-hidden bg-[#F4F4F1] select-none">
      
      {/* ✦ 1. CINEMATIC MEADOW & GLOWING CRT TV LANDSCAPE BACKGROUND ✦ */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-meadow-crt.jpg"
          alt="Lush green meadow landscape with glowing vintage CRT television"
          fill
          priority
          quality={90}
          className="object-cover object-bottom"
          sizes="100vw"
        />

        {/* Soft top gradient blend to integrate seamlessly with the light navbar */}
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#F4F4F1] via-[#F4F4F1]/60 to-transparent pointer-events-none" />

        {/* Bottom dark vignette to ensure partner logos and metric text have contrast */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none" />
      </div>

      {/* ✦ 2. MAIN EDITORIAL HERO CONTENT (LEFT-ALIGNED) ✦ */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full my-auto">
        <div className="max-w-2xl space-y-5">
          
          {/* Main Headline: Two-tone Gray & Black */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-0.5"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-extrabold tracking-tight leading-[1.04]">
              <span className="text-[#7E7E7A] block">
                Scale your ideas.
              </span>
              <span className="text-[#0E0E0E] block">
                Build with AI.
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg md:text-[19px] text-[#4A4A45] max-w-lg font-normal leading-relaxed pt-1"
          >
            Deploy custom neural agents, LLMs, and automation in one seamless flow.
          </motion.p>

          {/* ✦ 3. THE "START BUILD" CTA PILL BUTTON ✦ */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pt-3"
          >
            <Link
              href="/contact"
              onClick={() => analytics.trackCTA("Start Build", "hero_section", "/contact")}
              className="group inline-flex items-center gap-3.5 pl-2 pr-6 py-2 rounded-2xl bg-[#111111] hover:bg-black text-white shadow-xl hover:shadow-2xl transition-all duration-300 select-none cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-white text-black flex items-center justify-center font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5 shadow-sm">
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </div>
              <span className="text-sm sm:text-base font-semibold tracking-tight text-white">
                Start Build
              </span>
            </Link>
          </motion.div>

        </div>
      </div>

      {/* ✦ 4. BOTTOM METRICS & ENTERPRISE LOGOS BAR ✦ */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-2"
        >
          {/* Left Social Proof Copy */}
          <div className="text-xs sm:text-[13px] text-white/90 font-medium leading-snug drop-shadow-md max-w-xs sm:max-w-sm">
            <span className="block">+2,400 active deployments and 8,200 brands</span>
            <span className="text-white/75">trust our high-performance architecture.</span>
          </div>

          {/* Right Brand Logos Row */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 lg:gap-10 text-white/85">
            {PARTNER_LOGOS.map((partner, index) => (
              <div
                key={index}
                className="opacity-80 hover:opacity-100 transition-opacity drop-shadow-md"
              >
                {partner.node}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

    </section>
  );
};
