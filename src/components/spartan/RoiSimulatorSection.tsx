"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";

type Currency = "INR" | "USD";

const AUTOMATION_RATE = 0.65;
const WEEKS_PER_YEAR = 52;

interface RangeSliderProps {
  id: string;
  label: string;
  valueDisplay: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  ticks: [string, string, string];
  onChange: (value: number) => void;
}

function RangeSlider({
  id,
  label,
  valueDisplay,
  value,
  min,
  max,
  step = 1,
  ticks,
  onChange,
}: RangeSliderProps) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={id}
          className="text-[14px] sm:text-[15px] font-semibold text-[#1a1a1a] tracking-tight"
        >
          {label}
        </label>
        <span className="text-[13px] sm:text-[13.5px] font-mono font-semibold text-[#1a1a1a] bg-black/[0.04] border border-black/[0.06] px-2.5 py-0.5 rounded-lg tabular-nums shrink-0">
          {valueDisplay}
        </span>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          background: `linear-gradient(to right, #1a1a1a ${percent}%, #d8dce0 ${percent}%)`,
        }}
        className="aethel-range w-full"
      />

      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 tabular-nums">
        <span>{ticks[0]}</span>
        <span>{ticks[1]}</span>
        <span>{ticks[2]}</span>
      </div>
    </div>
  );
}

export function RoiSimulatorSection() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [staffSize, setStaffSize] = useState<number>(25);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(12);
  const [hourlyCostInr, setHourlyCostInr] = useState<number>(1000);
  const [hourlyCostUsd, setHourlyCostUsd] = useState<number>(35);

  const metrics = useMemo(() => {
    const hoursReclaimed = Math.round(
      staffSize * hoursPerWeek * WEEKS_PER_YEAR * AUTOMATION_RATE
    );
    const activeHourlyRate = currency === "INR" ? hourlyCostInr : hourlyCostUsd;
    const annualSavings = hoursReclaimed * activeHourlyRate;

    const paybackMonths = Math.max(
      0.5,
      Math.min(6.0, Number((12 / Math.max(hoursReclaimed / 1000, 1.8)).toFixed(1)))
    );

    let formattedSavings = "";
    let savingsSubtext = "";

    if (currency === "INR") {
      formattedSavings = `₹${annualSavings.toLocaleString("en-IN")}`;
      if (annualSavings >= 10_000_000) {
        savingsSubtext = `≈ ₹${(annualSavings / 10_000_000).toFixed(2)} Crores saved annually`;
      } else if (annualSavings >= 100_000) {
        savingsSubtext = `≈ ₹${(annualSavings / 100_000).toFixed(2)} Lakhs saved annually`;
      } else {
        savingsSubtext = "Conservative net annual operational yield";
      }
    } else {
      formattedSavings = `$${annualSavings.toLocaleString("en-US")}`;
      savingsSubtext = "Conservative net annual operational yield";
    }

    return {
      hoursReclaimed,
      paybackMonths,
      formattedSavings,
      savingsSubtext,
    };
  }, [currency, staffSize, hoursPerWeek, hourlyCostInr, hourlyCostUsd]);

  return (
    <section
      id="roi-simulator"
      className="relative w-full py-8 sm:py-10 lg:py-12 px-6 sm:px-10 lg:px-14 bg-[#eef0f2] select-none [contain:layout_paint] scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Header Row: Two-Tone Typography + Monochrome Currency Capsule */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl text-left">
            <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2">
              // BUSINESS CASE SIMULATOR
            </p>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-[-0.035em] leading-[1.08]">
              <span className="text-neutral-400 block mb-0.5 font-semibold">
                Estimate your annual
              </span>
              <span className="text-[#1a1a1a] block font-bold">
                automation &amp; IT efficiency ROI.
              </span>
            </h2>
          </div>

          {/* Currency Toggle Capsule */}
          <div
            role="group"
            aria-label="Currency selector"
            className="inline-flex items-center self-start sm:self-end bg-white/95 border border-black/[0.08] rounded-2xl p-1 shadow-[0_2px_12px_rgba(0,0,0,0.04)] shrink-0"
          >
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              className={`px-4 py-2 rounded-xl text-[12.5px] font-semibold transition-all cursor-pointer ${
                currency === "INR"
                  ? "bg-[#1a1a1a] text-white shadow-sm"
                  : "text-neutral-600 hover:text-[#1a1a1a]"
              }`}
            >
              INR (₹)
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`px-4 py-2 rounded-xl text-[12.5px] font-semibold transition-all cursor-pointer ${
                currency === "USD"
                  ? "bg-[#1a1a1a] text-white shadow-sm"
                  : "text-neutral-600 hover:text-[#1a1a1a]"
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>

        {/* Main Studio Container */}
        <div className="w-full bg-[#e5e8ea]/70 border border-black/[0.08] rounded-[28px] p-6 sm:p-10 lg:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.05)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side: 3 Clean Interactive Sliders */}
          <div className="lg:col-span-7 flex flex-col gap-7 sm:gap-8">
            <RangeSlider
              id="roi-staff-size"
              label="Operations, Support & Admin Staff Size"
              valueDisplay={`${staffSize} Employees`}
              value={staffSize}
              min={5}
              max={250}
              step={1}
              ticks={["5", "125", "250"]}
              onChange={setStaffSize}
            />

            <RangeSlider
              id="roi-hours-week"
              label="Repetitive Manual Tasks per Employee / Week"
              valueDisplay={`${hoursPerWeek} hrs / week`}
              value={hoursPerWeek}
              min={2}
              max={30}
              step={1}
              ticks={["2 hrs", "16 hrs", "30 hrs"]}
              onChange={setHoursPerWeek}
            />

            {currency === "INR" ? (
              <RangeSlider
                id="roi-hourly-cost-inr"
                label="Average Loaded Hourly Cost"
                valueDisplay={`₹${hourlyCostInr.toLocaleString("en-IN")} / hr`}
                value={hourlyCostInr}
                min={10}
                max={4500}
                step={10}
                ticks={["₹10/hr", "₹2,250/hr", "₹4,500/hr"]}
                onChange={setHourlyCostInr}
              />
            ) : (
              <RangeSlider
                id="roi-hourly-cost-usd"
                label="Average Loaded Hourly Cost"
                valueDisplay={`$${hourlyCostUsd.toLocaleString("en-US")} / hr`}
                value={hourlyCostUsd}
                min={15}
                max={150}
                step={5}
                ticks={["$15/hr", "$80/hr", "$150/hr"]}
                onChange={setHourlyCostUsd}
              />
            )}
          </div>

          {/* Right Side: Elevated Studio Projection Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-black/[0.08] rounded-[24px] p-6 sm:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.06)] flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 bg-[#eef0f2] border border-black/[0.06] rounded-full px-3 py-1.5 mb-5">
                <span className="w-4 h-4 rounded-[5px] bg-[#1a1a1a] flex items-center justify-center text-white text-[8px]">
                  ✦
                </span>
                <span className="text-[12px] font-medium text-neutral-800 tracking-tight">
                  Conservative 65% Automation Rate
                </span>
              </div>

              <p className="text-[13px] font-medium text-neutral-500 mb-1.5">
                Projected Net Annual Operational Savings
              </p>

              <div className="text-[36px] sm:text-[42px] xl:text-[46px] font-bold text-[#1a1a1a] tracking-[-0.03em] leading-none tabular-nums">
                {metrics.formattedSavings}
              </div>

              <p className="mt-2.5 text-[12.5px] font-mono text-neutral-500">
                {metrics.savingsSubtext}
              </p>

              <div className="w-full border-t border-black/[0.08] my-6" />

              <div className="w-full grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[12px] font-medium text-neutral-500 mb-1">
                    Annual Hours Reclaimed
                  </p>
                  <p className="text-[20px] sm:text-[22px] font-bold text-[#1a1a1a] tabular-nums tracking-tight">
                    {metrics.hoursReclaimed.toLocaleString("en-US")} hrs
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-medium text-neutral-500 mb-1">
                    Est. Payback Window
                  </p>
                  <p className="text-[20px] sm:text-[22px] font-bold text-[#1a1a1a] tabular-nums tracking-tight">
                    {metrics.paybackMonths} Months
                  </p>
                </div>
              </div>

              {/* Signature Aethel Dark Capsule CTA */}
              <Link
                href="/contact"
                className="mt-7 w-full inline-flex items-center justify-between gap-3 bg-[#1a1a1a] hover:bg-[#282828] text-white rounded-2xl p-1.5 pr-5 shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_6px_25px_rgba(0,0,0,0.25)] transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[12px] bg-white flex items-center justify-center text-[#1a1a1a] shadow-sm shrink-0">
                    <svg
                      className="w-4 h-4 translate-x-0.5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                  <span className="text-[14.5px] font-semibold tracking-tight text-white">
                    Validate With a Custom Audit
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
