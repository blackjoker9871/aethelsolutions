"use client";

import React, { useRef } from "react";
import { useViewportVideo } from "@/hooks/useViewportVideo";

export function ArchitectureShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useViewportVideo(sectionRef, videoRef, 0.3);

  return (
    <section
      ref={sectionRef}
      id="architecture"
      className="relative w-full py-6 sm:py-10 lg:py-12 px-6 sm:px-10 lg:px-14 overflow-clip [contain:layout_paint] bg-[#eef0f2] select-none scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left Column: Clean Video Showcase Display (Assembly Prototype, Scroll-Triggered) */}
        <div className="w-full lg:w-[52%] shrink-0">
          <div className="relative rounded-[28px] overflow-clip aspect-[16/10] sm:aspect-[16/9] bg-[#e5e8ea] border border-black/[0.08] shadow-[0_18px_40px_rgba(0,0,0,0.06)]">
            <video
              ref={videoRef}
              muted
              playsInline
              preload="auto"
              poster="/images/capabilities-poster.jpg"
              onEnded={(e) => e.currentTarget.pause()}
              className="w-full h-full object-cover transform-gpu will-change-transform"
            >
              <source src="/videos/capabilities-desktop.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Right Column: Section Typography & Overview */}
        <div className="w-full lg:w-[48%] text-left flex flex-col items-start justify-center">
          <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-bold text-[#1a1a1a] tracking-[-0.035em] leading-[1.08]">
            End-to-End AI Automation, Core IT &amp; Advisory Services
          </h2>

          <p className="mt-4 sm:mt-5 text-[15.5px] sm:text-[17px] text-neutral-600 font-normal leading-relaxed max-w-xl">
            Browse all 17 specialized practices across AI Automation, Core IT &amp; Software Engineering, and Executive Advisory. Inspect architecture blueprints, deliverables, and implementation timelines.
          </p>
        </div>
      </div>
    </section>
  );
}
