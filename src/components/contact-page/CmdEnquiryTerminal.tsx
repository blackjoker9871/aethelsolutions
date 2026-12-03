"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Check, RotateCcw, ArrowUpRight, Loader2, Terminal } from "lucide-react";
import { ApiResponse } from "@/lib/server/types";
import { analytics } from "@/lib/analytics";

interface EnquiryFormData {
  name: string;
  companyName: string;
  website: string;
  industry: string;
  problemDescription: string;
  problemCategories: string[];
  currentWorkflow: string;
  systemTypes: string[];
  projectStage: string;
  timeline: string;
  budget: string;
  email: string;
  phone: string;
  additionalNotes: string;
  consent: boolean;
  website_hp: string;
}

const INITIAL_DATA: EnquiryFormData = {
  name: "",
  companyName: "",
  website: "",
  industry: "",
  problemDescription: "",
  problemCategories: [],
  currentWorkflow: "",
  systemTypes: [],
  projectStage: "",
  timeline: "",
  budget: "",
  email: "",
  phone: "",
  additionalNotes: "",
  consent: true,
  website_hp: "",
};

const INDUSTRIES = [
  "HEALTHCARE",
  "MANUFACTURING",
  "AUTOMOTIVE",
  "RETAIL",
  "EDUCATION",
  "LEGAL",
  "FINANCE",
  "LOGISTICS",
  "REAL ESTATE",
  "PROFESSIONAL SERVICES",
  "OTHER",
];

const PROBLEM_CATEGORIES = [
  "REPETITIVE WORK",
  "CUSTOMER COMMUNICATION",
  "SALES FOLLOW-UP",
  "DATA MANAGEMENT",
  "INTERNAL WORKFLOW",
  "APPOINTMENTS",
  "REPORTING",
  "MANUAL OPERATIONS",
  "CUSTOM SOFTWARE",
  "OTHER",
];

const SYSTEM_MODULES = [
  "AI SYSTEM",
  "AI AUTOMATION",
  "WORKFLOW AUTOMATION",
  "CUSTOM SOFTWARE",
  "AI AGENT",
  "VOICE AI",
  "WHATSAPP SYSTEM",
  "COMPUTER VISION",
  "BUSINESS DASHBOARD",
  "NOT SURE YET",
];

const PROJECT_STAGES = [
  "JUST AN IDEA",
  "I KNOW THE PROBLEM",
  "I HAVE A CLEAR REQUIREMENT",
  "WE NEED TO REPLACE AN EXISTING SYSTEM",
  "WE NEED TO SCALE AN EXISTING SYSTEM",
];

const TIMELINES = [
  "AS SOON AS POSSIBLE",
  "WITHIN 1 MONTH",
  "1–3 MONTHS",
  "3+ MONTHS",
  "NO FIXED TIMELINE",
];

const BUDGET_RANGES = [
  "UNDER ₹50K",
  "₹50K–₹2L",
  "₹2L–₹5L",
  "₹5L–₹10L",
  "₹10L+",
  "NOT SURE YET",
];

const STEPS = [
  {
    id: 1,
    tabLabel: "identity",
    cmd: "aethel init --identity",
    question: "Hello. Who are we building with, and which sector does your business operate in?",
  },
  {
    id: 2,
    tabLabel: "diagnose",
    cmd: "aethel diagnose --problem",
    question: "Walk me through the operational bottleneck or manual workflow you want to automate.",
  },
  {
    id: 3,
    tabLabel: "modules",
    cmd: "aethel select --architecture",
    question: "Which AI systems or custom software modules should we engineer for your stack?",
  },
  {
    id: 4,
    tabLabel: "scope",
    cmd: "aethel scope --timeline",
    question: "Where does this initiative stand right now, and what is your target launch window?",
  },
  {
    id: 5,
    tabLabel: "dispatch",
    cmd: "aethel dispatch --submit",
    question: "Final step — where should our engineering leadership send your technical blueprint?",
  },
] as const;

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  showCursor?: boolean;
  className?: string;
}

function TypewriterText({
  text,
  speed = 18,
  delay = 0,
  showCursor = true,
  className = "",
}: TypewriterTextProps) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setCount(0);
    setDone(false);

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(text.length);
      setDone(true);
      return;
    }

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const startTimer = setTimeout(() => {
      let current = 0;
      intervalId = setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= text.length) {
          if (intervalId) clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, delay]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {showCursor && !done && (
          <span className="inline-block w-[7px] h-[14px] bg-white/85 align-middle ml-0.5 animate-pulse" />
        )}
      </span>
    </span>
  );
}

export function CmdEnquiryTerminal() {
  const [step, setStep] = useState<number>(1);
  const [form, setForm] = useState<EnquiryFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [referenceId, setReferenceId] = useState<string>("");
  const startedRef = useRef(false);
  const receiptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isSubmitted && receiptRef.current) {
      receiptRef.current.focus();
    }
  }, [isSubmitted]);

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      analytics.trackEvent("project_intake_started", { step: "business", step_number: 1 });
    }
  };

  const toggleMulti = (field: "problemCategories" | "systemTypes", value: string) => {
    markStarted();
    setErrors((prev) => ({ ...prev, [field]: "" }));
    setForm((prev) => {
      const current = prev[field];
      if (value === "NOT SURE YET") {
        return {
          ...prev,
          [field]: current.includes("NOT SURE YET") ? [] : ["NOT SURE YET"],
        };
      }
      const clean = current.filter((v) => v !== "NOT SURE YET");
      return {
        ...prev,
        [field]: clean.includes(value) ? clean.filter((v) => v !== value) : [...clean, value],
      };
    });
  };

  const validateStep = (targetStep: number): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (targetStep === 1) {
      if (form.name.trim().length < 2) errs.name = "ERR: --name requires at least 2 characters.";
      if (form.companyName.trim().length < 2) errs.companyName = "ERR: --company requires at least 2 characters.";
      if (!form.industry) errs.industry = "ERR: select an --industry flag.";
    } else if (targetStep === 2) {
      if (form.problemDescription.trim().length < 10) {
        errs.problemDescription = "ERR: --problem requires at least 10 characters.";
      }
    } else if (targetStep === 3) {
      if (form.systemTypes.length === 0) {
        errs.systemTypes = "ERR: select at least one --module flag.";
      }
    } else if (targetStep === 4) {
      if (!form.projectStage) errs.projectStage = "ERR: select a --stage flag.";
      if (!form.timeline) errs.timeline = "ERR: select a --timeline flag.";
    } else if (targetStep === 5) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        errs.email = "ERR: provide a valid --email address.";
      }
      if (form.phone.replace(/\D/g, "").length < 7) {
        errs.phone = "ERR: provide a valid --phone / WhatsApp number (min 7 digits).";
      }
      if (!form.consent) {
        errs.consent = "ERR: privacy acknowledgment required (--agree-privacy).";
      }
    }
    return errs;
  };

  const handleNext = () => {
    const errs = validateStep(step);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStep((s) => Math.min(5, s + 1));
  };

  const handleReset = () => {
    setForm(INITIAL_DATA);
    setErrors({});
    setServerError(null);
    setIsSubmitted(false);
    setReferenceId("");
    setStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    // Validate all steps sequentially so server validation is always happy
    for (let s = 1; s <= 5; s++) {
      const errs = validateStep(s);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        setStep(s);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/project-intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data: ApiResponse<{ referenceId?: string }> = await res.json();

      if (res.ok && data.success) {
        setReferenceId(data.projectReference || data.data?.referenceId || "AETHEL-LOGGED");
        setIsSubmitted(true);
        analytics.trackProjectBriefSubmitted({
          industry: form.industry,
          system_types: form.systemTypes,
          project_stage: form.projectStage,
          timeline: form.timeline,
          budget_range: form.budget || undefined,
        });
      } else if (!data.success) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.message || "ERR 500: Submission failed. Please verify fields.");
        return;
      } else {
        setServerError("ERR 500: Submission failed. Please verify fields.");
        return;
      }
    } catch {
      setServerError("ERR NETWORK: Could not reach /api/project-intake. Try again or email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const completedChecks = [
    form.name.trim().length >= 2 && form.companyName.trim().length >= 2 && Boolean(form.industry),
    form.problemDescription.trim().length >= 10,
    form.systemTypes.length > 0,
    Boolean(form.projectStage && form.timeline),
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) && form.phone.replace(/\D/g, "").length >= 7 && form.consent,
  ];
  const currentMeta = STEPS[step - 1];
  const readyCount = completedChecks.filter(Boolean).length;

  return (
    <div className="w-full max-w-5xl mx-auto px-6 sm:px-10 pb-20 sm:pb-24">
      <div className="rounded-[28px] bg-[#141414] border border-black/15 shadow-[0_24px_60px_rgba(0,0,0,0.14)] overflow-hidden text-neutral-100">
          {/* Terminal Window Chrome Bar */}
          <div className="bg-[#1b1b1e] px-5 py-3.5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/35" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/60" />
              </div>
              <div className="flex items-center gap-1.5 text-[11.5px] font-mono text-neutral-400">
                <Terminal className="w-3.5 h-3.5 text-neutral-400" />
                <span>aethel@studio:~/enquiry</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10.5px] font-mono uppercase tracking-wider text-neutral-300 tabular-nums">
                {isSubmitted ? "200 OK · LOGGED" : `STEP 0${step} / 05 · ${readyCount}/5 READY`}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-[10.5px] font-mono text-neutral-300 transition-colors cursor-pointer"
                title="Reset session"
              >
                <RotateCcw className="w-3 h-3" />
                <span>clear</span>
              </button>
            </div>
          </div>

          {/* Interactive Step Tabs */}
          {!isSubmitted && (
            <div className="px-5 py-2.5 bg-[#18181a] border-b border-white/[0.06] flex items-center gap-1.5 overflow-x-auto">
              {STEPS.map((s, idx) => {
                const isActive = step === s.id;
                const isDone = completedChecks[idx];
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep(s.id);
                    }}
                    className={`px-3 py-1.5 rounded-lg font-mono text-[11px] whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? "bg-white text-[#141414] font-semibold"
                        : isDone
                        ? "bg-white/[0.08] text-neutral-200 hover:bg-white/[0.14]"
                        : "text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>0{s.id}</span>
                    <span>{s.tabLabel}</span>
                    {isDone && !isActive && <Check className="w-3 h-3 text-neutral-300" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* Terminal Prompt Stream & Form Body */}
          {isSubmitted ? (
            <div
              ref={receiptRef}
              tabIndex={-1}
              className="p-6 sm:p-10 font-mono space-y-6 focus:outline-none"
            >
              <div className="space-y-2.5">
                <div className="text-xs text-neutral-400">
                  <TypewriterText
                    text="$ ./submit-enquiry --verify --dispatch"
                    speed={16}
                    showCursor={false}
                  />
                </div>
                <div className="text-sm sm:text-[15px] text-neutral-200 leading-relaxed">
                  <TypewriterText
                    text="Enquiry packet verified and dispatched to Aethel engineering desk."
                    speed={18}
                    delay={420}
                  />
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#141414] text-xs font-bold">
                  <Check className="w-3.5 h-3.5" />
                  <span>STATUS 200 OK — ENQUIRY LOGGED</span>
                </div>
              </div>

              <div className="rounded-2xl bg-[#1c1c1e] border border-white/10 p-5 space-y-2 text-xs sm:text-[13px] text-neutral-300">
                <div>
                  <span className="text-neutral-500">REF_ID:</span>{" "}
                  <span className="text-white font-bold">{referenceId}</span>
                </div>
                <div>
                  <span className="text-neutral-500">CONTACT:</span>{" "}
                  <span>{form.name} ({form.companyName})</span>
                </div>
                <div>
                  <span className="text-neutral-500">MODULES:</span>{" "}
                  <span>{form.systemTypes.join(", ")}</span>
                </div>
                <div>
                  <span className="text-neutral-500">NEXT_STEP:</span>{" "}
                  <span>Engineering team will respond to {form.email} within 24h.</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-xl bg-white text-[#141414] hover:bg-neutral-200 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>./new-enquiry</span>
                </button>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-white/40 px-4 py-2.5 text-xs text-neutral-200 transition-colors"
                >
                  <span>cd /projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 font-mono space-y-6">
              {/* Hidden Honeypot */}
              <input
                type="text"
                name="website_hp"
                value={form.website_hp}
                onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Command Header + Typed Conversational Prompt */}
              <div className="pb-5 border-b border-white/[0.08] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs sm:text-[13px] text-neutral-400">
                    <span className="text-neutral-500">C:\aethel&gt;</span>{" "}
                    <TypewriterText
                      key={`cmd-${step}`}
                      text={currentMeta.cmd}
                      speed={22}
                      showCursor={false}
                      className="text-white font-semibold"
                    />
                  </div>
                  <span className="text-[11px] text-neutral-500">
                    REQUIRED *
                  </span>
                </div>

                {/* Typed Assistant Question */}
                <div className="rounded-2xl bg-[#1a1a1d] border border-white/[0.08] px-4 py-3.5 space-y-1.5">
                  <div className="text-[10.5px] uppercase tracking-[0.16em] text-neutral-500">
                    aethel://assistant · prompt 0{step}
                  </div>
                  <p className="text-[13.5px] sm:text-[14.5px] text-neutral-100 leading-relaxed min-h-[1.6em]">
                    <TypewriterText
                      key={`q-${step}`}
                      text={currentMeta.question}
                      speed={16}
                      delay={260}
                      showCursor={true}
                    />
                  </p>
                </div>

                {/* Previous Answered Session Echo */}
                {step > 1 && (
                  <div className="text-[11px] text-neutral-500 space-y-1 pt-0.5">
                    {form.name && form.companyName && (
                      <div className="truncate">
                        <span className="text-neutral-400">✓ [01]</span>{" "}
                        {form.name} @ {form.companyName}
                        {form.industry ? ` · ${form.industry}` : ""}
                      </div>
                    )}
                    {step > 2 && form.problemDescription && (
                      <div className="truncate">
                        <span className="text-neutral-400">✓ [02]</span>{" "}
                        &ldquo;{form.problemDescription.slice(0, 72)}
                        {form.problemDescription.length > 72 ? "..." : ""}&rdquo;
                      </div>
                    )}
                    {step > 3 && form.systemTypes.length > 0 && (
                      <div className="truncate">
                        <span className="text-neutral-400">✓ [03]</span>{" "}
                        {form.systemTypes.join(" + ")}
                      </div>
                    )}
                    {step > 4 && form.projectStage && form.timeline && (
                      <div className="truncate">
                        <span className="text-neutral-400">✓ [04]</span>{" "}
                        {form.projectStage} · {form.timeline}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* STEP 1: IDENTITY */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cmd-name" className="block min-h-[18px] text-[11.5px] text-neutral-300">
                        <TypewriterText
                          key={`lbl-name-${step}`}
                          text="? What is your full name? *"
                          speed={14}
                          delay={380}
                          showCursor={false}
                        />
                      </label>
                      <input
                        id="cmd-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          markStarted();
                          setErrors((p) => ({ ...p, name: "" }));
                          setForm({ ...form, name: e.target.value });
                        }}
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-[#1c1c1e] border border-white/10 focus:border-white/45 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
                      />
                      {errors.name && <p className="text-[11px] text-amber-300">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="cmd-company" className="block min-h-[18px] text-[11.5px] text-neutral-300">
                        <TypewriterText
                          key={`lbl-co-${step}`}
                          text="? What is your company or venture name? *"
                          speed={14}
                          delay={560}
                          showCursor={false}
                        />
                      </label>
                      <input
                        id="cmd-company"
                        type="text"
                        value={form.companyName}
                        onChange={(e) => {
                          markStarted();
                          setErrors((p) => ({ ...p, companyName: "" }));
                          setForm({ ...form, companyName: e.target.value });
                        }}
                        placeholder="Company or venture name"
                        className="w-full rounded-xl bg-[#1c1c1e] border border-white/10 focus:border-white/45 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
                      />
                      {errors.companyName && <p className="text-[11px] text-amber-300">{errors.companyName}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="min-h-[18px] text-[11.5px] text-neutral-300">
                      <TypewriterText
                        key={`lbl-ind-${step}`}
                        text="? Which primary industry do you operate in? *"
                        speed={14}
                        delay={740}
                        showCursor={false}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {INDUSTRIES.map((ind) => {
                        const selected = form.industry === ind;
                        return (
                          <button
                            key={ind}
                            type="button"
                            onClick={() => {
                              markStarted();
                              setErrors((p) => ({ ...p, industry: "" }));
                              setForm({ ...form, industry: ind });
                            }}
                            className={`px-3 py-1.5 rounded-lg text-[11px] border transition-colors cursor-pointer ${
                              selected
                                ? "bg-white text-[#141414] border-white font-bold"
                                : "bg-[#1c1c1e] border-white/10 text-neutral-300 hover:border-white/30"
                            }`}
                          >
                            --{ind.toLowerCase().replace(/\s+/g, "-")}
                          </button>
                        );
                      })}
                    </div>
                    {errors.industry && <p className="text-[11px] text-amber-300">{errors.industry}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cmd-website" className="block min-h-[18px] text-[11.5px] text-neutral-400">
                      <TypewriterText
                        key={`lbl-web-${step}`}
                        text="? Company website URL [optional]"
                        speed={14}
                        delay={920}
                        showCursor={false}
                      />
                    </label>
                    <input
                      id="cmd-website"
                      type="text"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                      placeholder="https://yourcompany.com"
                      className="w-full rounded-xl bg-[#1c1c1e] border border-white/10 focus:border-white/45 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: PROBLEM */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="min-h-[18px] text-[11.5px] text-neutral-300">
                      <TypewriterText
                        key={`lbl-btags-${step}`}
                        text="? Which areas feel heaviest right now? [optional multi-select]"
                        speed={14}
                        delay={380}
                        showCursor={false}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {PROBLEM_CATEGORIES.map((cat) => {
                        const selected = form.problemCategories.includes(cat);
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => toggleMulti("problemCategories", cat)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] border transition-colors cursor-pointer ${
                              selected
                                ? "bg-white text-[#141414] border-white font-bold"
                                : "bg-[#1c1c1e] border-white/10 text-neutral-300 hover:border-white/30"
                            }`}
                          >
                            {selected ? `[x] ${cat}` : `[ ] ${cat}`}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11.5px]">
                      <label htmlFor="cmd-problem" className="text-neutral-300">
                        <TypewriterText
                          key={`lbl-prob-${step}`}
                          text="? Describe the problem or workflow you want engineered *"
                          speed={14}
                          delay={580}
                          showCursor={false}
                        />
                      </label>
                      <span className={form.problemDescription.trim().length >= 10 ? "text-neutral-300" : "text-neutral-500"}>
                        {form.problemDescription.trim().length}/10+ chars
                      </span>
                    </div>
                    <textarea
                      id="cmd-problem"
                      rows={4}
                      value={form.problemDescription}
                      onChange={(e) => {
                        markStarted();
                        setErrors((p) => ({ ...p, problemDescription: "" }));
                        setForm({ ...form, problemDescription: e.target.value });
                      }}
                      placeholder="Describe the manual process, bottleneck, or software system you want to engineer..."
                      className="w-full rounded-xl bg-[#1c1c1e] border border-white/10 focus:border-white/45 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-colors resize-none"
                    />
                    {errors.problemDescription && (
                      <p className="text-[11px] text-amber-300">{errors.problemDescription}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cmd-workflow" className="block min-h-[18px] text-[11.5px] text-neutral-400">
                      <TypewriterText
                        key={`lbl-wf-${step}`}
                        text="? How does your team handle this today? [optional]"
                        speed={14}
                        delay={780}
                        showCursor={false}
                      />
                    </label>
                    <input
                      id="cmd-workflow"
                      type="text"
                      value={form.currentWorkflow}
                      onChange={(e) => setForm({ ...form, currentWorkflow: e.target.value })}
                      placeholder="e.g., WhatsApp enquiries, spreadsheets, manual billing"
                      className="w-full rounded-xl bg-[#1c1c1e] border border-white/10 focus:border-white/45 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: SYSTEM MODULES */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="min-h-[18px] text-[11.5px] text-neutral-300">
                    <TypewriterText
                      key={`lbl-mods-${step}`}
                      text="? Select one or more system modules to deploy *"
                      speed={14}
                      delay={380}
                      showCursor={false}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SYSTEM_MODULES.map((mod) => {
                      const selected = form.systemTypes.includes(mod);
                      return (
                        <button
                          key={mod}
                          type="button"
                          onClick={() => toggleMulti("systemTypes", mod)}
                          className={`px-4 py-3 rounded-xl border text-left text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                            selected
                              ? "bg-white text-[#141414] border-white font-bold"
                              : "bg-[#1c1c1e] border-white/10 text-neutral-300 hover:border-white/30"
                          }`}
                        >
                          <span>{mod}</span>
                          <span className="text-[10.5px] opacity-75">
                            {selected ? "[ENABLED]" : "[ ]"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.systemTypes && <p className="text-[11px] text-amber-300">{errors.systemTypes}</p>}
                </div>
              )}

              {/* STEP 4: SCOPE & BUDGET */}
              {step === 4 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="min-h-[18px] text-[11.5px] text-neutral-300">
                      <TypewriterText
                        key={`lbl-stg-${step}`}
                        text="? What stage is this project currently at? *"
                        speed={14}
                        delay={380}
                        showCursor={false}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_STAGES.map((stg) => {
                        const selected = form.projectStage === stg;
                        return (
                          <button
                            key={stg}
                            type="button"
                            onClick={() => {
                              setErrors((p) => ({ ...p, projectStage: "" }));
                              setForm({ ...form, projectStage: stg });
                            }}
                            className={`px-3 py-2 rounded-lg text-[11px] border transition-colors cursor-pointer ${
                              selected
                                ? "bg-white text-[#141414] border-white font-bold"
                                : "bg-[#1c1c1e] border-white/10 text-neutral-300 hover:border-white/30"
                            }`}
                          >
                            {stg}
                          </button>
                        );
                      })}
                    </div>
                    {errors.projectStage && <p className="text-[11px] text-amber-300">{errors.projectStage}</p>}
                  </div>

                  <div className="space-y-2">
                    <div className="min-h-[18px] text-[11.5px] text-neutral-300">
                      <TypewriterText
                        key={`lbl-tl-${step}`}
                        text="? What is your target launch timeline? *"
                        speed={14}
                        delay={580}
                        showCursor={false}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {TIMELINES.map((tl) => {
                        const selected = form.timeline === tl;
                        return (
                          <button
                            key={tl}
                            type="button"
                            onClick={() => {
                              setErrors((p) => ({ ...p, timeline: "" }));
                              setForm({ ...form, timeline: tl });
                            }}
                            className={`px-3 py-2 rounded-lg text-[11px] border transition-colors cursor-pointer ${
                              selected
                                ? "bg-white text-[#141414] border-white font-bold"
                                : "bg-[#1c1c1e] border-white/10 text-neutral-300 hover:border-white/30"
                            }`}
                          >
                            {tl}
                          </button>
                        );
                      })}
                    </div>
                    {errors.timeline && <p className="text-[11px] text-amber-300">{errors.timeline}</p>}
                  </div>

                  <div className="space-y-2">
                    <div className="min-h-[18px] text-[11.5px] text-neutral-400">
                      <TypewriterText
                        key={`lbl-bud-${step}`}
                        text="? Estimated project budget range? [optional]"
                        speed={14}
                        delay={780}
                        showCursor={false}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_RANGES.map((b) => {
                        const selected = form.budget === b;
                        return (
                          <button
                            key={b}
                            type="button"
                            onClick={() =>
                              setForm({ ...form, budget: selected ? "" : b })
                            }
                            className={`px-3 py-2 rounded-lg text-[11px] border transition-colors cursor-pointer ${
                              selected
                                ? "bg-white text-[#141414] border-white font-bold"
                                : "bg-[#1c1c1e] border-white/10 text-neutral-300 hover:border-white/30"
                            }`}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5: CONTACT & SUBMIT */}
              {step === 5 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cmd-email" className="block min-h-[18px] text-[11.5px] text-neutral-300">
                        <TypewriterText
                          key={`lbl-email-${step}`}
                          text="? Where should we send your brief? (Work Email) *"
                          speed={14}
                          delay={380}
                          showCursor={false}
                        />
                      </label>
                      <input
                        id="cmd-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setErrors((p) => ({ ...p, email: "" }));
                          setForm({ ...form, email: e.target.value });
                        }}
                        placeholder="you@company.com"
                        className="w-full rounded-xl bg-[#1c1c1e] border border-white/10 focus:border-white/45 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
                      />
                      {errors.email && <p className="text-[11px] text-amber-300">{errors.email}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="cmd-phone" className="block min-h-[18px] text-[11.5px] text-neutral-300">
                        <TypewriterText
                          key={`lbl-phone-${step}`}
                          text="? Direct phone or WhatsApp number? *"
                          speed={14}
                          delay={560}
                          showCursor={false}
                        />
                      </label>
                      <input
                        id="cmd-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setErrors((p) => ({ ...p, phone: "" }));
                          setForm({ ...form, phone: e.target.value });
                        }}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl bg-[#1c1c1e] border border-white/10 focus:border-white/45 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
                      />
                      {errors.phone && <p className="text-[11px] text-amber-300">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cmd-notes" className="block min-h-[18px] text-[11.5px] text-neutral-400">
                      <TypewriterText
                        key={`lbl-notes-${step}`}
                        text="? Anything else we should know before calling? [optional]"
                        speed={14}
                        delay={740}
                        showCursor={false}
                      />
                    </label>
                    <input
                      id="cmd-notes"
                      type="text"
                      value={form.additionalNotes}
                      onChange={(e) => setForm({ ...form, additionalNotes: e.target.value })}
                      placeholder="Links, specs, or preferred call window"
                      className="w-full rounded-xl bg-[#1c1c1e] border border-white/10 focus:border-white/45 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="pt-1 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setErrors((p) => ({ ...p, consent: "" }));
                        setForm({ ...form, consent: !form.consent });
                      }}
                      className="inline-flex items-center gap-2.5 text-xs text-neutral-300 hover:text-white cursor-pointer"
                    >
                      <span className="px-1.5 py-0.5 rounded bg-[#1c1c1e] border border-white/20 text-white font-bold">
                        {form.consent ? "[x]" : "[ ]"}
                      </span>
                      <span>
                        --agree-privacy (Acknowledge{" "}
                        <Link href="/privacy" className="underline hover:text-white">
                          Privacy Policy
                        </Link>{" "}
                        &amp;{" "}
                        <Link href="/terms" className="underline hover:text-white">
                          Terms
                        </Link>
                        )
                      </span>
                    </button>
                    {errors.consent && <p className="text-[11px] text-amber-300">{errors.consent}</p>}
                  </div>
                </div>
              )}

              {serverError && (
                <div className="rounded-xl bg-red-500/10 border border-red-400/30 px-4 py-3 text-xs text-red-200">
                  {serverError}
                </div>
              )}

              {/* Bottom Terminal Command Bar */}
              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div>
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-white/35 px-4 py-2.5 text-xs text-neutral-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>prev</span>
                    </button>
                  )}
                </div>

                <div>
                  {step < 5 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-neutral-200 text-[#141414] px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>next --step-0{step + 1}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-neutral-200 disabled:opacity-60 text-[#141414] px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>executing...</span>
                        </>
                      ) : (
                        <>
                          <span>./submit-enquiry</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
      </div>
    </div>
  );
}
