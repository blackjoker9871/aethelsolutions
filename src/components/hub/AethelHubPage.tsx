"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Cpu, HeartPulse, Layers } from "lucide-react";
import { INDUSTRY_DIVISIONS, IndustryDivision } from "@/data/divisions";

export function AethelHubPage() {
  const [selectedId, setSelectedId] = useState<IndustryDivision["id"]>("it-consultancy");

  const active =
    INDUSTRY_DIVISIONS.find((d) => d.id === selectedId) || INDUSTRY_DIVISIONS[0];

  const isNutrition = active.id === "nutrition";

  return (
    <div
      className="w-full min-h-screen flex flex-col justify-between transition-colors duration-500 select-none"
      style={{ backgroundColor: active.palette.canvas, color: "#1a1a1a" }}
    >
      {/* MAIN SHOW STAGE */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-8 sm:pt-10 pb-8 flex-1 flex flex-col justify-center">
        {/* Top Meta Bar with Brand Mark */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/[0.08]">
          <div className="flex items-center gap-3">
            <img
              src="/images/aethel-logo-mono.png"
              alt="Aethel"
              width={428}
              height={526}
              className="h-8 w-auto object-contain opacity-95"
            />
            <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              // AETHEL HUB · CHOOSE AN INDUSTRY SITE
            </p>
          </div>
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
            ACTIVE THEME: {active.palette.name.toUpperCase()}
          </span>
        </div>

        {/* 12-Col Split: Left Industry Switcher / Right Live Theme Preview Window */}
        <div className="pt-8 sm:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: INDUSTRY SELECTOR LIST (5 COLS) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h1 className="text-[36px] sm:text-[48px] lg:text-[54px] font-bold tracking-[-0.04em] leading-[1.03]">
                <span className="text-neutral-400 font-semibold block">
                  Select an
                </span>
                <span className="text-[#1a1a1a] block">
                  industry to enter.
                </span>
              </h1>
              <p className="mt-3 text-[15px] text-neutral-600 leading-relaxed max-w-md">
                Each Aethel division runs its own dedicated site and visual theme tailored to the domain.
              </p>
            </div>

            <div className="space-y-3" role="listbox" aria-label="Choose Industry Division">
              {INDUSTRY_DIVISIONS.map((division) => {
                const isSelected = division.id === active.id;
                const Icon = division.id === "it-consultancy" ? Cpu : HeartPulse;

                return (
                  <button
                    key={division.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(division.id)}
                    onMouseEnter={() => setSelectedId(division.id)}
                    className={`w-full text-left rounded-[24px] border p-5 transition-all duration-300 cursor-pointer flex items-start justify-between gap-4 ${
                      isSelected
                        ? division.id === "nutrition"
                          ? "bg-[#163024] text-white border-[#163024] shadow-[0_18px_40px_rgba(22,48,36,0.22)] -translate-y-0.5"
                          : "bg-[#141414] text-white border-[#141414] shadow-[0_18px_40px_rgba(0,0,0,0.16)] -translate-y-0.5"
                        : "bg-white/90 hover:bg-white text-[#1a1a1a] border-black/[0.08] hover:border-black/25"
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[10.5px] font-mono font-bold ${
                            isSelected ? "text-white/60" : "text-neutral-400"
                          }`}
                        >
                          {division.number}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider ${
                            isSelected
                              ? "bg-white/15 text-white"
                              : "bg-[#eef0f2] text-neutral-600"
                          }`}
                        >
                          {division.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 shrink-0 opacity-85" />
                        <h2 className="text-lg sm:text-xl font-bold tracking-tight truncate">
                          {division.name}
                        </h2>
                      </div>

                      <p
                        className={`text-xs leading-relaxed ${
                          isSelected ? "text-white/75" : "text-neutral-500"
                        }`}
                      >
                        Theme: {division.palette.name}
                      </p>
                    </div>

                    <span
                      className={`mt-1 w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-white text-[#141414]"
                          : "bg-black/[0.05] text-neutral-500"
                      }`}
                    >
                      {isSelected ? <Check className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: LIVE THEME PREVIEW WINDOW FOR SELECTED INDUSTRY (7 COLS) */}
          <div className="lg:col-span-7">
            <div
              className="rounded-[28px] overflow-hidden border transition-all duration-500 shadow-[0_28px_70px_rgba(0,0,0,0.14)]"
              style={{
                backgroundColor: isNutrition ? "#E7EFE9" : "#141414",
                borderColor: isNutrition ? "rgba(22,48,36,0.16)" : "rgba(0,0,0,0.18)",
                color: isNutrition ? "#163024" : "#FFFFFF",
              }}
            >
              {/* Mock Browser Chrome showing the route & theme swatches */}
              <div
                className="px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 transition-colors duration-500"
                style={{
                  backgroundColor: isNutrition ? "#DCE8E0" : "#1B1B1E",
                  borderColor: isNutrition ? "rgba(22,48,36,0.10)" : "rgba(255,255,255,0.08)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: isNutrition ? "rgba(22,48,36,0.22)" : "rgba(255,255,255,0.20)" }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: isNutrition ? "rgba(22,48,36,0.38)" : "rgba(255,255,255,0.35)" }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: isNutrition ? "#163024" : "rgba(255,255,255,0.65)" }}
                    />
                  </div>
                  <div
                    className="px-3 py-1 rounded-full text-[11px] font-mono flex items-center gap-1.5"
                    style={{
                      backgroundColor: isNutrition ? "#F5F4EE" : "rgba(255,255,255,0.06)",
                      color: isNutrition ? "#163024" : "#D4D4D4",
                    }}
                  >
                    <Layers className="w-3 h-3" />
                    <span>aethelsolutions.in{active.route}</span>
                  </div>
                </div>

                {/* Live Theme Palette Swatches */}
                <div className="flex items-center gap-1.5" title={`Theme: ${active.palette.name}`}>
                  <span
                    className="w-4 h-4 rounded-full border border-black/15"
                    style={{ backgroundColor: active.palette.canvas }}
                  />
                  <span
                    className="w-4 h-4 rounded-full border border-black/15"
                    style={{ backgroundColor: active.palette.surface }}
                  />
                  <span
                    className="w-4 h-4 rounded-full border border-white/20"
                    style={{ backgroundColor: active.palette.accent }}
                  />
                  <span
                    className="ml-1 text-[10.5px] font-mono uppercase tracking-wider opacity-75"
                  >
                    {active.palette.name}
                  </span>
                </div>
              </div>

              {/* Preview Body */}
              <div className="p-7 sm:p-10 space-y-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-mono uppercase tracking-[0.16em] font-semibold"
                    style={{ color: isNutrition ? "#495E52" : "#A3A3A3" }}
                  >
                    // DIVISION {active.number} SITE PREVIEW
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-[10.5px] font-mono uppercase tracking-[0.14em] font-bold"
                    style={{
                      backgroundColor: isNutrition ? "#163024" : "#FFFFFF",
                      color: isNutrition ? "#FFFFFF" : "#141414",
                    }}
                  >
                    {active.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <h2 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] leading-[1.08]">
                    {active.headline}
                  </h2>
                  <p
                    className="text-[15px] sm:text-[16px] leading-relaxed max-w-xl"
                    style={{ color: isNutrition ? "#364B3F" : "#D4D4D4" }}
                  >
                    {active.description}
                  </p>
                </div>

                {/* Capability Pills */}
                <div className="flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-xl text-[11px] font-mono font-medium border"
                      style={{
                        backgroundColor: isNutrition ? "#F5F4EE" : "rgba(255,255,255,0.06)",
                        borderColor: isNutrition ? "rgba(22,48,36,0.12)" : "rgba(255,255,255,0.12)",
                        color: isNutrition ? "#163024" : "#E5E5E5",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Enter Selected Industry Site Actions */}
                <div
                  className="pt-6 border-t flex flex-wrap items-center gap-3"
                  style={{
                    borderColor: isNutrition ? "rgba(22,48,36,0.12)" : "rgba(255,255,255,0.10)",
                  }}
                >
                  <Link
                    href={active.route}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-mono uppercase tracking-[0.12em] font-bold transition-transform hover:-translate-y-0.5 shadow-sm"
                    style={{
                      backgroundColor: isNutrition ? "#163024" : "#FFFFFF",
                      color: isNutrition ? "#FFFFFF" : "#141414",
                    }}
                  >
                    <span>{active.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href={active.secondaryHref}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-mono uppercase tracking-[0.12em] font-semibold border transition-colors"
                    style={{
                      borderColor: isNutrition ? "rgba(22,48,36,0.22)" : "rgba(255,255,255,0.18)",
                      color: isNutrition ? "#163024" : "#E5E5E5",
                    }}
                  >
                    <span>{active.secondaryLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MINIMAL HUB FOOTER STRIP */}
      <footer className="w-full border-t border-black/[0.08] py-5 px-6 sm:px-10 lg:px-14">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-neutral-500">
          <span>© {new Date().getFullYear()} Aethelsolutions Private Limited</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 uppercase tracking-[0.08em]">
            <Link href="/about" className="hover:text-[#1a1a1a] transition-colors">
              About
            </Link>
            <Link href="/work" className="hover:text-[#1a1a1a] transition-colors">
              Projects
            </Link>
            <Link href="/contact" className="hover:text-[#1a1a1a] transition-colors">
              Enquiry
            </Link>
            <Link href="/terms" className="hover:text-[#1a1a1a] transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-[#1a1a1a] transition-colors">
              Privacy
            </Link>
            <Link href="/refund-policy" className="hover:text-[#1a1a1a] transition-colors">
              Refund
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
