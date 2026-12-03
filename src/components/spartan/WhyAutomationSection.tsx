"use client";

import React, { useRef } from "react";
import { useViewportVideo } from "@/hooks/useViewportVideo";

interface AutomationPillar {
  number: string;
  title: string;
}

const AUTOMATION_PILLARS: AutomationPillar[] = [
  {
    number: "01",
    title: "Eliminate Manual Bottlenecks",
  },
  {
    number: "02",
    title: "Instant Structural Clarity",
  },
  {
    number: "03",
    title: "Scale Without Overhead",
  },
];

export function WhyAutomationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useViewportVideo(sectionRef, videoRef, 0.25);

  return (
    <section
      ref={sectionRef}
      id="why-automation"
      className="relative w-full py-8 sm:py-12 lg:py-16 px-6 sm:px-10 lg:px-14 overflow-clip [contain:layout_paint] bg-[#eef0f2] select-none scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left Column: Rounded Card Automation Video */}
        <div className="w-full lg:w-[52%] shrink-0">
          <div className="relative rounded-[28px] overflow-clip aspect-[16/10] sm:aspect-[16/9] bg-[#e5e8ea] border border-black/[0.08] shadow-[0_18px_40px_rgba(0,0,0,0.06)]">
            <video
              ref={videoRef}
              key="why-automation-clean-v2"
              muted
              playsInline
              preload="auto"
              poster="/images/why-automation-poster-v2.jpg?v=2"
              onEnded={(e) => e.currentTarget.pause()}
              className="w-full h-full object-cover object-center transform-gpu will-change-transform"
            >
              <source src="/videos/why-automation-v2.mp4?v=2" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Right Column: Section Typography & Pillars */}
        <div className="w-full lg:w-[48%] text-left flex flex-col items-start justify-center">
          <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2.5">
            // WHY AUTOMATION
          </p>

          <h2 className="text-[30px] sm:text-[38px] lg:text-[44px] font-bold tracking-[-0.035em] leading-[1.08]">
            <span className="text-neutral-400 block mb-0.5 font-semibold">
              End operational chaos.
            </span>
            <span className="text-[#1a1a1a] block font-bold">
              Run on structured precision.
            </span>
          </h2>

          <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[15.5px] text-neutral-600 font-normal leading-relaxed max-w-md mb-6 sm:mb-8">
            Replace manual handoffs and scattered workflows with self-organizing, deterministic automation.
          </p>

          <div className="w-full max-w-lg flex flex-col divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {AUTOMATION_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="py-3.5 sm:py-4 flex items-center gap-3.5 sm:gap-4"
              >
                <span className="text-[12px] sm:text-[13px] font-mono text-neutral-400 font-medium shrink-0">
                  {pillar.number}
                </span>
                <h3 className="text-[17px] sm:text-[19px] lg:text-[20px] font-bold text-[#1a1a1a] tracking-tight">
                  {pillar.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
