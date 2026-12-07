"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEditorialGsap } from "@/components/work-page/useEditorialGsap";
import { WorkEnquiryCTA } from "@/components/work-page/WorkEnquiryCTA";
import { TeamGridSection, TEAM_MEMBERS } from "@/components/shared/TeamGridSection";
import { useViewportVideo } from "@/hooks/useViewportVideo";

interface Principle {
  number: string;
  title: string;
  summary: string;
}

interface FocusArea {
  number: string;
  title: string;
  summary: string;
}

const PRINCIPLES: Principle[] = [
  {
    number: "01",
    title: "Understand First",
    summary: "Map every bottleneck and handoff before writing code.",
  },
  {
    number: "02",
    title: "Engineer, Don't Patch",
    summary: "Build durable foundations instead of fixing symptoms.",
  },
  {
    number: "03",
    title: "Automate With Purpose",
    summary: "Streamline real operations so automation removes friction.",
  },
  {
    number: "04",
    title: "Design For Real Work",
    summary: "Build systems operators adopt without heavy training.",
  },
  {
    number: "05",
    title: "Built For What's Next",
    summary: "Modular architectures designed to scale cleanly.",
  },
];

const FOCUS_AREAS: FocusArea[] = [
  {
    number: "01",
    title: "AI & Automation",
    summary: "Conversational agents, WhatsApp workflows, and deterministic routing.",
  },
  {
    number: "02",
    title: "Custom Software",
    summary: "Tailored ERPs, client portals, and industry-specific platforms.",
  },
  {
    number: "03",
    title: "Computer Vision",
    summary: "Optical measurement, scanning pipelines, and intelligent tools.",
  },
];

export function AboutPageContent() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEditorialGsap(rootRef);
  useViewportVideo(heroSectionRef, heroVideoRef, 0.15);

  return (
    <div ref={rootRef} className="w-full bg-[#eef0f2] text-[#1a1a1a]">
      {/* 1. FULL-SCREEN CONTENT-AWARE EDITORIAL HERO */}
      <section
        ref={heroSectionRef}
        className="relative w-full min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex flex-col md:flex-row md:items-center overflow-clip [contain:layout_paint] bg-[#eef0f2] text-[#1a1a1a]"
      >
        {/* Background Full-Screen Modular Assembly Video (Top on Mobile, Right-Weighted Full-Bleed on Desktop) */}
        <div className="relative md:absolute md:inset-0 w-full h-[38vh] min-h-[250px] md:h-full z-0 pointer-events-none overflow-clip isolate">
          <video
            ref={heroVideoRef}
            autoPlay
            muted
            playsInline
            preload="auto"
            poster="/images/about-hero-poster.jpg"
            onEnded={(e) => {
              e.currentTarget.pause();
            }}
            className="w-full h-full object-cover object-[76%_center] md:object-[right_center] transform-gpu will-change-transform"
          >
            <source src="/videos/about-hero-desktop.mp4" type="video/mp4" />
          </video>

          {/* Desktop: Smooth left-side horizontal blend protecting typography */}
          <div className="hidden md:block absolute inset-y-0 left-0 w-[62%] lg:w-[54%] bg-gradient-to-r from-[#eef0f2] via-[#eef0f2]/92 via-[66%] to-transparent pointer-events-none" />

          {/* Mobile: Clean bottom fade into content */}
          <div className="md:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#eef0f2] to-transparent pointer-events-none" />

          {/* Subtle top & bottom edge feathers */}
          <div className="hidden md:block absolute top-0 inset-x-0 h-14 bg-gradient-to-b from-[#eef0f2]/85 to-transparent pointer-events-none" />
          <div className="hidden md:block absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#eef0f2] to-transparent pointer-events-none" />
        </div>

        {/* Left-Aligned Hero Typography, CTAs & Metrics (Zero overlap on right modular assembly) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-8 md:py-16 flex justify-start">
          <div className="w-full md:w-[54%] lg:w-[49%] max-w-xl flex flex-col items-start text-left">
            <p
              data-reveal
              className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-4"
            >
              // ABOUT AETHEL · AETHELSOLUTIONS
            </p>

            <h1
              data-reveal
              className="text-[40px] sm:text-[54px] lg:text-[64px] xl:text-[70px] font-bold tracking-[-0.04em] leading-[1.01]"
            >
              <span className="block text-neutral-400 font-semibold">
                We build what
              </span>
              <span className="block text-[#1a1a1a]">
                business needs next.
              </span>
            </h1>

            <p
              data-reveal
              className="mt-5 text-[15px] sm:text-[16.5px] text-neutral-600 leading-relaxed max-w-md"
            >
              Not another software vendor. An engineering partner building custom software, AI automation, and intelligent systems around real operations.
            </p>

            <div data-reveal className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.08] px-4 py-2 text-[12px] font-mono uppercase tracking-[0.12em] font-semibold text-[#1a1a1a] shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:bg-[#1a1a1a] hover:text-white transition-colors"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] px-4 py-2 text-[12px] font-mono uppercase tracking-[0.12em] font-semibold text-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] hover:bg-black transition-colors"
              >
                <span>Start Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div
              data-reveal
              className="mt-8 pt-6 border-t border-black/[0.08] w-full max-w-md flex flex-wrap items-center gap-8 sm:gap-11"
            >
              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                  Core Team
                </div>
                <div className="mt-1 text-2xl font-bold tracking-tight text-[#1a1a1a] tabular-nums">
                  {String(TEAM_MEMBERS.length).padStart(2, "0")}
                </div>
              </div>

              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                  Principles
                </div>
                <div className="mt-1 text-2xl font-bold tracking-tight text-[#1a1a1a] tabular-nums">
                  05
                </div>
              </div>

              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                  Focus Areas
                </div>
                <div className="mt-1 text-2xl font-bold tracking-tight text-neutral-400 tabular-nums">
                  03
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OPERATING PHILOSOPHY */}
      <section className="w-full bg-white text-[#1a1a1a] py-20 sm:py-24 border-y border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div data-reveal className="mb-12 sm:mb-14">
            <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2.5">
              // 01 PHILOSOPHY
            </p>
            <h2 className="text-[36px] sm:text-[48px] lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04]">
              <span className="text-neutral-400 font-semibold">How we </span>
              <span className="text-[#1a1a1a]">think &amp; build.</span>
            </h2>
          </div>

          <div
            data-reveal
            className="divide-y divide-black/[0.08] border-y border-black/[0.08]"
          >
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-1 text-[12px] font-mono text-neutral-400 font-medium">
                  {item.number}
                </div>
                <h3 className="md:col-span-5 text-xl sm:text-2xl font-bold tracking-tight text-[#1a1a1a]">
                  {item.title}
                </h3>
                <p className="md:col-span-6 text-[15px] text-neutral-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE FOCUS AREAS */}
      <section className="w-full bg-[#eef0f2] text-[#1a1a1a] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div data-reveal className="mb-12 sm:mb-14">
            <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2.5">
              // 02 CAPABILITIES
            </p>
            <h2 className="text-[36px] sm:text-[48px] lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04]">
              <span className="text-neutral-400 font-semibold">Systems built </span>
              <span className="text-[#1a1a1a]">for scale.</span>
            </h2>
          </div>

          <div
            data-reveal
            className="grid grid-cols-1 md:grid-cols-3 border-y border-black/[0.08] divide-y md:divide-y-0 md:divide-x divide-black/[0.08]"
          >
            {FOCUS_AREAS.map((area) => (
              <div key={area.number} className="py-8 md:px-7 first:md:pl-0 last:md:pr-0">
                <div className="text-[12px] font-mono text-neutral-400 font-medium mb-4">
                  {area.number}
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#1a1a1a] mb-2">
                  {area.title}
                </h3>
                <p className="text-[14.5px] text-neutral-600 leading-relaxed">
                  {area.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP & ENGINEERING TEAM */}
      <TeamGridSection
        eyebrow="// 03 LEADERSHIP & ENGINEERING"
        withReveal
        borderVariant="top"
        variant="group"
      />

      {/* 5. CLOSING CTA */}
      <WorkEnquiryCTA />
    </div>
  );
}
