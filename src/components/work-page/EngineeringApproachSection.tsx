"use client";

import React, { useRef } from "react";
import { useEditorialGsap } from "./useEditorialGsap";

const APPROACH_STEPS = [
  {
    number: "01",
    title: "Understand the business",
    caption: "Operations & bottlenecks first.",
  },
  {
    number: "02",
    title: "Architect the solution",
    caption: "Workflows, data & integrations.",
  },
  {
    number: "03",
    title: "Engineer with purpose",
    caption: "Custom systems built to ship.",
  },
  {
    number: "04",
    title: "Evolve continuously",
    caption: "Refined as scale grows.",
  },
];

export function EngineeringApproachSection() {
  const containerRef = useRef<HTMLElement>(null);
  useEditorialGsap(containerRef);

  return (
    <section
      ref={containerRef}
      id="our-approach"
      aria-label="Our Engineering Approach"
      className="w-full bg-[#eef0f2] text-[#1a1a1a] py-20 sm:py-24 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div data-reveal className="pb-10 border-b border-black/[0.08]">
          <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2">
            // 03 HOW WE WORK
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06]">
            <span className="text-neutral-400 font-semibold">Engineering discipline. </span>
            <span className="text-[#1a1a1a]">Built to endure.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-black/[0.08] border-b border-black/[0.08]">
          {APPROACH_STEPS.map((step) => (
            <div
              key={step.number}
              data-reveal
              className="py-8 md:py-10 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between space-y-8"
            >
              <div className="text-xs font-mono font-semibold text-neutral-400 tracking-[0.14em]">
                {step.number}
              </div>
              <div className="space-y-1.5">
                <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#1a1a1a]">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-500 font-medium">
                  {step.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
