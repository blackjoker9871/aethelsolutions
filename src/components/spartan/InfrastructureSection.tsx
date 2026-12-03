"use client";

import React, { useState } from "react";

const capabilitiesPillars = [
  {
    category: "Data & Cloud Infrastructure",
    count: "6 Capabilities",
    items: [
      { id: "01", name: "Real-time ETL Data Pipelines", desc: "Sub-10ms latency streaming" },
      { id: "02", name: "API Gateway & Microservices", desc: "Deterministic API routing" },
      { id: "03", name: "Multi-Cloud Resilient Architecture", desc: "Fail-safe zero-downtime" },
      { id: "04", name: "Event-Driven Streaming (Kafka)", desc: "High-throughput messaging" },
      { id: "05", name: "Zero-Downtime CI/CD Systems", desc: "Automated canary deployments" },
      { id: "06", name: "Autonomous Database Tuning", desc: "Adaptive indexing & query cache" },
    ],
  },
  {
    category: "Autonomous AI & Neural Agents",
    count: "7 Capabilities",
    items: [
      { id: "07", name: "Deterministic Multi-Agent Swarms", desc: "Collaborative agent consensus" },
      { id: "08", name: "Domain-Fine-Tuned LLMs", desc: "Proprietary enterprise models" },
      { id: "09", name: "Dynamic Vector Memory (RAG)", desc: "Semantic context retrieval" },
      { id: "10", name: "Voice & Multimodal Interface Agents", desc: "Real-time sensory cognition" },
      { id: "11", name: "Automated Workflow Orchestration", desc: "End-to-end task execution" },
      { id: "12", name: "Self-Healing Error Correction", desc: "Autonomous triage & fallback" },
      { id: "13", name: "Continuous Edge Inference", desc: "Ultra-low-latency deployment" },
    ],
  },
  {
    category: "Governance, Security & ROI",
    count: "4 Capabilities",
    items: [
      { id: "14", name: "SOC2 & HIPAA Compliant Audits", desc: "Cryptographic audit logging" },
      { id: "15", name: "Real-Time Hallucination Guardrails", desc: "Output validation firewall" },
      { id: "16", name: "Granular RBAC & Token Monitoring", desc: "Spend caps & role scoping" },
      { id: "17", name: "Automated Bottleneck & ROI Tracking", desc: "Continuous efficiency yield" },
    ],
  },
];

export function InfrastructureSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative w-full py-24 sm:py-32 px-6 sm:px-10 lg:px-14 bg-[#eef0f2] border-t border-black/[0.06] overflow-hidden font-sans select-none flex flex-col justify-between">
      {/* Subtle atmospheric ambient glow matching Hero */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black/[0.02] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-white/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-16 lg:gap-20">
        {/* TOP ROW: Content + Spartan-Style Floating Spec Card */}
        <div className="w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-16">
          {/* Left Column: Typography & CTAs (Matches Hero Style Exactly) */}
          <div className="max-w-2xl text-left">
            {/* Pill Badge (Same pill language as Hero navbar capsules) */}
            <div className="inline-flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-neutral-200/80 rounded-full px-4 py-2 shadow-[0_2px_12px_rgba(0,0,0,0.04)] mb-8">
              <div className="w-5 h-5 rounded-[6px] bg-[#1a1a1a] flex items-center justify-center text-white text-[9px]">
                ✦
              </div>
              <span className="text-[13px] font-medium text-neutral-800 tracking-tight">
                Enterprise AI Automation &amp; Full-Stack IT Engineering
              </span>
            </div>

            {/* Main Headline: Two-tone Hierarchy (Muted Gray + Bold Charcoal Black) */}
            <h2 className="text-[42px] sm:text-[56px] lg:text-[68px] font-bold tracking-[-0.035em] leading-[1.04]">
              <span className="text-neutral-400 block mb-1 font-semibold">
                Build resilient digital infrastructure.
              </span>
              <span className="text-[#1a1a1a] block font-bold">
                Run daily operations on autonomous AI.
              </span>
            </h2>

            {/* Subtitle Description */}
            <p className="mt-5 sm:mt-6 text-[15px] sm:text-[17px] lg:text-[18px] text-neutral-600 font-normal leading-relaxed max-w-xl">
              AI automation only succeeds when backed by clean data pipelines, connected APIs, and secure cloud architecture. Nexus unites all{" "}
              <strong className="font-semibold text-neutral-900">
                17 core IT engineering, AI automation, and governance capabilities
              </strong>{" "}
              into one accountable enterprise partner.
            </p>

            {/* Action Buttons (Spartan Signature Styling) */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              {/* Primary: Dark Capsule with White Squircle Icon */}
              <a
                href="#capabilities"
                className="inline-flex items-center gap-3.5 bg-[#1a1a1a] hover:bg-[#282828] text-white rounded-2xl p-1.5 pr-6 shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_6px_25px_rgba(0,0,0,0.25)] transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-[12px] bg-white flex items-center justify-center text-[#1a1a1a] shadow-sm">
                  <svg
                    className="w-4 h-4 translate-x-0.5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.8}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <span className="text-[15px] font-semibold tracking-tight text-white">
                  Explore All 17 Capabilities
                </span>
              </a>

              {/* Secondary: White Capsule Button with Calendar Icon */}
              <a
                href="#audit"
                className="inline-flex items-center gap-2.5 bg-white/95 hover:bg-white text-neutral-900 border border-neutral-200/80 rounded-2xl px-5 py-3 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-neutral-300 transition-all font-medium text-[14px] sm:text-[15px] cursor-pointer"
              >
                <svg
                  className="w-4 h-4 text-neutral-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <rect x="3" y="4" width="18" height="18" rx="3" />
                  <line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" />
                  <line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <circle cx="8" cy="14" r="1" fill="currentColor" />
                  <circle cx="12" cy="14" r="1" fill="currentColor" />
                  <circle cx="16" cy="14" r="1" fill="currentColor" />
                </svg>
                <span>Request Bottleneck &amp; ROI Audit</span>
              </a>
            </div>
          </div>

          {/* Right Column: Floating Architecture Spec Card (Matches "Digital Brain" Card Theme) */}
          <div className="w-full max-w-[340px] sm:max-w-[370px] shrink-0 bg-white rounded-[26px] p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-black/5 transition-transform hover:-translate-y-1 duration-300 self-center lg:self-auto">
            {/* Live Telemetry / Architecture Monitor Screen */}
            <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] bg-[#0c0d0e] p-5 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[11px] font-mono tracking-wider text-emerald-400 uppercase font-semibold">
                    17-Engine Active
                  </span>
                </div>
                <span className="text-[11px] font-mono text-neutral-500">
                  LATENCY 4.2ms
                </span>
              </div>

              {/* Minimal Waveform / Core Visualization */}
              <div className="space-y-2 py-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                  <span>NEURAL PIPELINES</span>
                  <span className="text-white font-medium">99.99% UPTIME</span>
                </div>
                <div className="w-full bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-white h-full rounded-full w-[94%]" />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 pt-1">
                  <span>AUTONOMOUS AGENTS</span>
                  <span className="text-white font-medium">17 / 17 READY</span>
                </div>
                <div className="w-full bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-white h-full rounded-full w-[100%]" />
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                <span>SOC2 TYPE II VERIFIED</span>
                <span>FAILOVER: ZERO-LOSS</span>
              </div>
            </div>

            {/* Card Info Footer */}
            <div className="flex items-center justify-between px-3 pt-3.5 pb-1">
              <div>
                <h3 className="text-[15px] font-semibold text-neutral-900 tracking-tight leading-tight">
                  Autonomous Core
                </h3>
                <p className="text-[12px] font-mono text-neutral-400 mt-0.5 tracking-tight">
                  // Architecture v4.2
                </p>
              </div>

              <div className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-700 hover:text-black hover:translate-x-0.5 transition-all">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM MATRIX: Spartan Minimal 17-Capability Breakdown */}
        <div id="capabilities" className="w-full pt-10 border-t border-black/[0.06]">
          {/* Tab Selector matching Spartan Pill Filter Style */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8">
            {capabilitiesPillars.map((pillar, idx) => (
              <button
                key={pillar.category}
                onClick={() => setActiveTab(idx)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-medium transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === idx
                    ? "bg-[#1a1a1a] text-white shadow-sm"
                    : "bg-white/90 hover:bg-white text-neutral-600 border border-neutral-200/80 hover:border-neutral-300"
                }`}
              >
                <span>{pillar.category}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                    activeTab === idx
                      ? "bg-white/20 text-white"
                      : "bg-neutral-100 text-neutral-500"
                  }`}
                >
                  {pillar.count}
                </span>
              </button>
            ))}
          </div>

          {/* Capability Cards Grid (Clean Spartan Monochrome Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilitiesPillars[activeTab].items.map((item) => (
              <div
                key={item.id}
                className="group p-5 rounded-[20px] bg-white border border-black/[0.05] shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:border-black/15 transition-all flex flex-col justify-between"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-[12px] font-mono font-semibold text-neutral-400 group-hover:text-black transition-colors">
                    // {item.id}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-400 group-hover:bg-[#1a1a1a] group-hover:text-white transition-all text-xs">
                    →
                  </div>
                </div>

                <div>
                  <h4 className="text-[15px] font-semibold text-neutral-900 group-hover:text-black transition-colors tracking-tight">
                    {item.name}
                  </h4>
                  <p className="mt-1 text-[13px] text-neutral-500 font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
