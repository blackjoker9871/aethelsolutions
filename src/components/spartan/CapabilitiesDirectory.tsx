"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useViewportVideo } from "@/hooks/useViewportVideo";

interface CategoryPillar {
  number: string;
  title: string;
  count: string;
  href: string;
}

const CATEGORIES: CategoryPillar[] = [
  {
    number: "01",
    title: "AI Automation Services",
    count: "7 Practices",
    href: "/work",
  },
  {
    number: "02",
    title: "Core IT & Software Engineering",
    count: "8 Practices",
    href: "/work",
  },
  {
    number: "03",
    title: "Advisory & Transformation",
    count: "2 Practices",
    href: "/contact",
  },
];

export function CapabilitiesDirectory() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useViewportVideo(sectionRef, videoRef, 0.25);

  return (
    <section
      ref={sectionRef}
      id="practices"
      className="relative w-full min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex flex-col md:flex-row md:items-center overflow-clip [contain:layout_paint] bg-[#eef0f2] select-none scroll-mt-16 sm:scroll-mt-20"
    >
      {/* 1. CINEMATIC HUMANOID ROBOT VIDEO (STACKED TOP ON MOBILE, FULL-BLEED RIGHT ON DESKTOP) */}
      <div className="relative md:absolute md:inset-0 w-full h-[40vh] min-h-[250px] md:h-full z-0 pointer-events-none flex justify-end items-center overflow-clip isolate">
        <video
          ref={videoRef}
          key="humanoid-video-clean-v2"
          muted
          playsInline
          preload="auto"
          poster="/images/capabilities-humanoid-poster-v2.jpg?v=2"
          onEnded={(e) => e.currentTarget.pause()}
          className="w-full h-full object-cover object-[75%_top] md:object-[right_center] transform-gpu will-change-transform"
        >
          <source src="/videos/capabilities-humanoid-v2.mp4?v=2" type="video/mp4" />
        </video>

        {/* Desktop: Soft edge blend from video left edge into site background (keeps practice counts crisp) */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-[62%] lg:w-[52%] bg-gradient-to-r from-[#eef0f2] via-[#eef0f2]/95 via-[72%] to-transparent pointer-events-none" />

        {/* Mobile: Clean bottom fade into text block */}
        <div className="md:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#eef0f2] to-transparent pointer-events-none" />

        {/* Subtle bottom edge feather on desktop */}
        <div className="hidden md:block absolute bottom-0 inset-x-0 h-10 sm:h-12 bg-gradient-to-t from-[#eef0f2] to-transparent pointer-events-none" />
      </div>

      {/* 2. SECTION CONTENT: POSITIONED ON THE LEFT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-8 md:py-0 flex justify-start">
        <div className="w-full md:w-[50%] lg:w-[45%] max-w-xl flex flex-col items-start text-left">
          {/* Monospace Section Tag */}
          <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2.5">
            // CAPABILITIES &amp; PRACTICES
          </p>

          {/* Main Headline */}
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold text-[#1a1a1a] tracking-[-0.035em] leading-[1.08] mb-3.5">
            17 Specialized Practices. Built for Scale.
          </h2>

          <p className="text-[14px] sm:text-[15.5px] text-neutral-600 font-normal leading-relaxed max-w-md mb-7 sm:mb-9">
            Browse our core engineering domains. Select any category to explore architecture blueprints and deliverables.
          </p>

          {/* CLEAN MAIN CATEGORY HEADINGS ONLY */}
          <div className="w-full flex flex-col divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.number}
                href={cat.href}
                className="py-4 sm:py-5 transition-all group flex items-center justify-between gap-4 cursor-pointer"
              >
                {/* Left: Number + Main Heading */}
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="text-[12px] sm:text-[13px] font-mono text-neutral-400 font-medium">
                    {cat.number}
                  </span>
                  <h3 className="text-[18px] sm:text-[21px] lg:text-[23px] font-bold text-[#1a1a1a] tracking-tight group-hover:text-black group-hover:translate-x-1.5 transition-transform duration-200">
                    {cat.title}
                  </h3>
                </div>

                {/* Right: Practice Count + Arrow Circle */}
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[11px] sm:text-[12px] font-mono text-neutral-500 font-medium">
                    {cat.count}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-black/[0.04] group-hover:bg-[#1a1a1a] text-neutral-600 group-hover:text-white flex items-center justify-center text-[13px] transition-colors duration-200">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
