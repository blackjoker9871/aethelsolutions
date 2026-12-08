import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRY_DIVISIONS } from "@/data/divisions";

export function AethelHubPage() {
  return (
    <div className="w-full min-h-screen bg-[#eceae4] text-[#1a1917] flex flex-col items-center justify-center px-6 py-16 select-none">
      <div className="w-full max-w-2xl flex flex-col items-center text-center space-y-10">
        {/* Brand Mark & Hub Tag */}
        <div className="flex flex-col items-center gap-3">
          <img
            src="/images/aethel-logo-mono.png"
            alt="Aethel"
            width={428}
            height={526}
            className="h-10 sm:h-11 w-auto object-contain opacity-95"
          />
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#6e6a61] font-semibold">
            Aethel Hub
          </span>
        </div>

        {/* Minimalist Title */}
        <h1 className="text-[38px] sm:text-[52px] font-bold tracking-[-0.04em] leading-[1.05] text-[#1a1917]">
          Select Industry
        </h1>

        {/* Just 2 Industry Buttons */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          {INDUSTRY_DIVISIONS.map((division) => {
            const isNutrition = division.id === "nutrition";
            return (
              <Link
                key={division.id}
                href={division.route}
                className={`group rounded-[24px] px-7 py-7 flex flex-col justify-between gap-8 text-left transition-all duration-300 hover:-translate-y-1 ${
                  isNutrition
                    ? "bg-[#6b422b] hover:bg-[#573420] text-[#faf6ef] border border-[#3b281e]/15 shadow-[0_18px_40px_rgba(59,40,30,0.18)]"
                    : "bg-[#141414] hover:bg-black text-white border border-black/15 shadow-[0_18px_40px_rgba(0,0,0,0.14)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-mono tracking-[0.14em] ${
                      isNutrition ? "text-[#e5cbb8]" : "text-neutral-400"
                    }`}
                  >
                    {division.number}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isNutrition
                        ? "bg-[#f3ede2] text-[#3b281e]"
                        : "bg-white text-[#141414]"
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <span className="block text-xl sm:text-[22px] font-bold tracking-tight leading-snug">
                    {division.label}
                  </span>
                  {division.sublabel && (
                    <span className="mt-1.5 inline-block text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#e5cbb8]">
                      {division.sublabel}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
