"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEditorialGsap } from "./useEditorialGsap";

export function WorkEnquiryCTA() {
  const containerRef = useRef<HTMLElement>(null);
  useEditorialGsap(containerRef);

  return (
    <section
      ref={containerRef}
      aria-label="Start a Project Enquiry"
      className="w-full bg-[#eef0f2] text-[#1a1a1a] pb-20 sm:pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div
          data-reveal
          className="bg-[#1a1a1a] text-white rounded-[28px] p-8 sm:p-14 lg:p-18 shadow-[0_25px_60px_rgba(0,0,0,0.12)] flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-neutral-400">
              // NEXT STEP
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.04em] leading-[1.04]">
              <span className="text-neutral-400 font-semibold block mb-1">
                Have a problem to solve?
              </span>
              <span className="text-white block">
                Let&apos;s build the system.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-white hover:bg-[#eef0f2] text-[#1a1a1a] rounded-2xl p-1.5 pr-6 shadow-md transition-all group"
            >
              <div className="w-10 h-10 rounded-[12px] bg-[#1a1a1a] flex items-center justify-center text-white">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <span className="text-[14.5px] font-semibold tracking-tight">
                Start a Project
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
