import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, HeartPulse, Sparkles } from "lucide-react";

const CARE_PILLARS = [
  {
    number: "01",
    title: "Clinical Nutrition Plans",
    summary:
      "Structured dietary protocols tailored around medical history, lab markers, and sustainable daily habits.",
  },
  {
    number: "02",
    title: "Metabolic & Gut Health",
    summary:
      "Evidence-led interventions for weight management, glycemic balance, PCOS, and digestive wellness without crash dieting.",
  },
  {
    number: "03",
    title: "Performance & Lifestyle Fueling",
    summary:
      "Targeted macronutrient timing, recovery nutrition, and practical meal architecture built around busy schedules.",
  },
  {
    number: "04",
    title: "Guided Continuous Care",
    summary:
      "Regular check-ins, progress tracking, and protocol adaptations engineered on Aethel's digital health infrastructure.",
  },
];

const LAUNCH_PHASES = [
  {
    phase: "PHASE 01",
    status: "IN PROGRESS",
    title: "Clinical Protocol & Care Architecture",
    detail:
      "Finalizing structured diagnostic intake workflows, personalized dietetic templates, and patient progress tracking.",
  },
  {
    phase: "PHASE 02",
    status: "NEXT",
    title: "Priority Cohort Onboarding",
    detail:
      "Opening limited 1-on-1 early-access consultations for individuals and corporate wellness teams.",
  },
  {
    phase: "PHASE 03",
    status: "UPCOMING",
    title: "Full Aethel Nutrition Rollout",
    detail:
      "Public launch of full clinical nutrition programs, recurring follow-up care, and integrated client tracking.",
  },
];

export function NutritionLaunchPage() {
  return (
    <div className="w-full bg-[#f3ede2] text-[#3b281e] select-none">
      {/* 1. HERO SECTION (EARTHY WARM LINEN & TERRACOTTA UMBER) */}
      <section className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-16 sm:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#3b281e]/12">
          <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-[#7a5d4e] font-semibold">
            // 02 AETHEL HUB · NUTRITION &amp; DIETETICS
          </p>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8c4a32] text-[#faf6ef] text-[10.5px] font-mono uppercase tracking-[0.14em] font-semibold">
            <Sparkles className="w-3 h-3 text-[#f3dccb]" />
            <span>Launching Soon</span>
          </span>
        </div>

        <div className="pt-8 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-[40px] sm:text-[56px] lg:text-[68px] font-bold tracking-[-0.04em] leading-[1.02]">
              <span className="text-[#8a6f5e] font-semibold block">
                Aethel Nutrition
              </span>
              <span className="text-[#3b281e] block">
                &amp; Dietetics.
              </span>
            </h1>

            <p className="mt-5 text-[16px] sm:text-[18px] text-[#5e483c] leading-relaxed max-w-2xl">
              Precision dietetics, clinical nutrition therapy, and practical metabolic wellness — engineered with measurable science and built for real everyday routines.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#6b422b] hover:bg-[#573420] text-[#faf6ef] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] font-bold transition-colors shadow-[0_6px_18px_rgba(59,40,30,0.18)]"
              >
                <span>Join Early Access</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#e8dfd1] border border-[#3b281e]/15 hover:border-[#3b281e]/35 text-[#3b281e] px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] font-semibold transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Switch Industry</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-[26px] bg-[#3b281e] text-[#faf6ef] p-6 sm:p-7 space-y-5 shadow-[0_20px_50px_rgba(59,40,30,0.2)]">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#d9bfa9]">
                // LAUNCH STATUS
              </span>
              <HeartPulse className="w-4 h-4 text-[#f0dbc9]" />
            </div>
            <div className="space-y-3 border-t border-white/15 pt-4 text-xs font-mono">
              <div className="flex justify-between gap-2">
                <span className="text-[#d9bfa9]">DIVISION</span>
                <span className="text-[#faf6ef] font-semibold">Nutrition &amp; Dietetics</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#d9bfa9]">STAGE</span>
                <span className="text-[#faf6ef] font-semibold">Pre-Launch Cohort</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#d9bfa9]">CONSULTATIONS</span>
                <span className="text-[#faf6ef] font-semibold">Early Waitlist Open</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLINICAL CARE PILLARS (WARM CLAY SANDSTONE BAND) */}
      <section className="w-full bg-[#e8dfd1] text-[#3b281e] py-20 sm:py-24 border-y border-[#3b281e]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="mb-12 sm:mb-14">
            <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-[#7a5d4e] font-semibold mb-2.5">
              // 01 CARE PILLARS
            </p>
            <h2 className="text-[34px] sm:text-[46px] lg:text-[54px] font-bold tracking-[-0.035em] leading-[1.04]">
              <span className="text-[#8a6f5e] font-semibold">Evidence first. </span>
              <span className="text-[#3b281e]">Built around life.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CARE_PILLARS.map((item) => (
              <div
                key={item.number}
                className="rounded-[26px] bg-[#f7f2e8] border border-[#3b281e]/10 p-6 sm:p-8 space-y-3"
              >
                <div className="text-[11.5px] font-mono text-[#9c5236] font-semibold">
                  {item.number}
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#3b281e]">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#5e483c] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LAUNCH PIPELINE */}
      <section className="w-full bg-[#f3ede2] text-[#3b281e] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 space-y-12">
          <div>
            <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-[#7a5d4e] font-semibold mb-2.5">
              // 02 ROLLOUT ROADMAP
            </p>
            <h2 className="text-[34px] sm:text-[46px] lg:text-[54px] font-bold tracking-[-0.035em] leading-[1.04]">
              <span className="text-[#8a6f5e] font-semibold">Preparing for </span>
              <span className="text-[#3b281e]">launch.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LAUNCH_PHASES.map((p) => (
              <div
                key={p.phase}
                className="rounded-[26px] bg-[#faf6ef] border border-[#3b281e]/10 p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#9c5236] font-semibold">
                      {p.phase}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#e8dfd1] text-[10px] font-mono font-bold text-[#3b281e]">
                      {p.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-[#3b281e]">
                    {p.title}
                  </h3>
                  <p className="text-[14px] text-[#5e483c] leading-relaxed">
                    {p.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Early Access Banner */}
          <div className="rounded-[28px] bg-[#3b281e] text-[#faf6ef] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_24px_60px_rgba(59,40,30,0.2)]">
            <div className="space-y-2 max-w-xl">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#d9bfa9]">
                // PRIORITY COHORT &amp; PARTNERSHIPS
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Reserve early access for Aethel Nutrition &amp; Dietetics.
              </h3>
              <p className="text-sm text-[#e6d5c5] leading-relaxed">
                Send us an enquiry for individual nutrition consultations, corporate wellness programs, or clinical collaborations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#f3ede2] hover:bg-white text-[#3b281e] px-5 py-3 text-xs font-mono uppercase tracking-[0.12em] font-bold transition-colors"
              >
                <span>Request Early Access</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
