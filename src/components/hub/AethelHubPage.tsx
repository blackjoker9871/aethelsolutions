import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Cpu, HeartPulse, Layers } from "lucide-react";
import { TeamGridSection } from "@/components/shared/TeamGridSection";

const HUB_PILLARS = [
  {
    number: "01",
    title: "IT & Engineering Core",
    summary:
      "Bespoke AI agents, process automation, computer vision, and full-stack software built for real operations.",
    href: "/it-consultancy",
    linkLabel: "Explore IT & Consultancy",
  },
  {
    number: "02",
    title: "Nutrition & Dietetics",
    summary:
      "Evidence-based clinical dietetics, metabolic health protocols, and guided nutrition care launching soon.",
    href: "/nutrition",
    linkLabel: "View Launch Preview",
  },
  {
    number: "03",
    title: "Unified Studio Leadership",
    summary:
      "Shared engineering talent, product standards, and direct founder accountability across every Aethel venture.",
    href: "/about",
    linkLabel: "About Aethel Hub",
  },
];

export function AethelHubPage() {
  return (
    <div className="w-full bg-[#eef0f2] text-[#1a1a1a] select-none">
      {/* 1. AETHEL HUB HERO & DIVISION LAUNCHPAD */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-16 sm:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/[0.08]">
          <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
            // 00 AETHEL HUB · VENTURE &amp; CONSULTANCY STUDIO
          </p>
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
            AETHELSOLUTIONS PRIVATE LIMITED
          </span>
        </div>

        <div className="pt-8 sm:pt-12 max-w-4xl">
          <h1 className="text-[42px] sm:text-[60px] lg:text-[74px] font-bold tracking-[-0.04em] leading-[1.01]">
            <span className="text-neutral-400 font-semibold block">
              One Aethel hub.
            </span>
            <span className="text-[#1a1a1a] block">
              Intelligent divisions.
            </span>
          </h1>
          <p className="mt-5 text-[16px] sm:text-[18.5px] text-neutral-600 leading-relaxed max-w-2xl">
            From enterprise AI &amp; software engineering to our upcoming{" "}
            <span className="text-[#1a1a1a] font-semibold">
              Aethel Nutrition &amp; Dietetics
            </span>{" "}
            practice — explore every Aethel division from one central hub.
          </p>
        </div>

        {/* 2. TWO CORE DIVISION CARDS */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* DIVISION 01: IT & CONSULTANCY SERVICES (DARK FOCAL) */}
          <div className="lg:col-span-6 group rounded-[28px] bg-[#141414] text-white border border-black/15 p-7 sm:p-9 flex flex-col justify-between gap-8 shadow-[0_24px_60px_rgba(0,0,0,0.14)] hover:-translate-y-1 transition-all duration-300">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#141414] text-[10.5px] font-mono uppercase tracking-[0.14em] font-bold">
                  <Cpu className="w-3 h-3" />
                  <span>01 · IT &amp; Consultancy</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Active Practice</span>
                </span>
              </div>

              <div>
                <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.1] text-white">
                  Aethel IT &amp; Consultancy Services
                </h2>
                <p className="mt-3 text-[15px] text-neutral-300 leading-relaxed">
                  Custom AI automation, workflow systems, computer vision pipelines, and dedicated software engineering built around real business bottlenecks.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["AI Systems", "Core IT & ERPs", "17 Practices", "ROI Simulator"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/[0.08] border border-white/10 text-[11px] font-mono text-neutral-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
              <Link
                href="/it-consultancy"
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-neutral-200 text-[#141414] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] font-bold transition-colors"
              >
                <span>Enter IT &amp; Consultancy</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-white/40 text-neutral-200 px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] transition-colors"
              >
                <span>Case Studies</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* DIVISION 02: AETHEL NUTRITION & DIETETICS (CRISP STUDIO WHITE) */}
          <div className="lg:col-span-6 group rounded-[28px] bg-white text-[#1a1a1a] border border-black/[0.08] p-7 sm:p-9 flex flex-col justify-between gap-8 shadow-[0_18px_45px_rgba(0,0,0,0.06)] hover:border-black/20 hover:-translate-y-1 transition-all duration-300">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eef0f2] border border-black/[0.06] text-[10.5px] font-mono uppercase tracking-[0.14em] font-bold text-[#1a1a1a]">
                  <HeartPulse className="w-3 h-3" />
                  <span>02 · Health &amp; Dietetics</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1a1a1a] text-white text-[10.5px] font-mono uppercase tracking-[0.14em] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  <span>Launching Soon</span>
                </span>
              </div>

              <div>
                <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.1] text-[#1a1a1a]">
                  Aethel Nutrition &amp; Dietetics
                </h2>
                <p className="mt-3 text-[15px] text-neutral-600 leading-relaxed">
                  Clinical nutrition, personalized metabolic meal protocols, and structured dietetic consultations — combining evidence-based care with precision tracking.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Clinical Dietetics", "Metabolic Care", "Performance Fuel", "Early Access"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#f4f5f7] border border-black/[0.06] text-[11px] font-mono text-neutral-700"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-black/[0.08] flex flex-wrap items-center gap-3">
              <Link
                href="/nutrition"
                className="inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] hover:bg-black text-white px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] font-bold transition-colors"
              >
                <span>Explore Nutrition Launch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#eef0f2] hover:bg-neutral-200 text-[#1a1a1a] px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] font-semibold transition-colors"
              >
                <span>Early Enquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HUB ARCHITECTURE OVERVIEW */}
      <section className="w-full bg-white text-[#1a1a1a] py-20 sm:py-24 border-y border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="mb-12 sm:mb-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2.5">
                // 01 HUB ARCHITECTURE
              </p>
              <h2 className="text-[36px] sm:text-[48px] lg:text-[54px] font-bold tracking-[-0.035em] leading-[1.04]">
                <span className="text-neutral-400 font-semibold">Built to scale </span>
                <span className="text-[#1a1a1a]">across industries.</span>
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-neutral-500">
              <Layers className="w-3.5 h-3.5" />
              <span>02 Active &amp; Launching Divisions</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-black/[0.08] divide-y md:divide-y-0 md:divide-x divide-black/[0.08]">
            {HUB_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="py-8 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="text-[12px] font-mono text-neutral-400 font-medium mb-4">
                    {pillar.number}
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-[#1a1a1a] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-[14.5px] text-neutral-600 leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] font-semibold text-[#1a1a1a] hover:opacity-75 transition-opacity w-fit"
                >
                  <span>{pillar.linkLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SHARED CORE TEAM */}
      <TeamGridSection
        id="team"
        eyebrow="// 02 HUB LEADERSHIP & CORE"
        borderVariant="both"
        variant="grid"
      />
    </div>
  );
}
