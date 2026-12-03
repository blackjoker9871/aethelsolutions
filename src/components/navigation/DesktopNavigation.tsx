"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkle } from "lucide-react";
import { NAV_ITEMS, PRIMARY_CTA } from "./navigationConfig";
import { analytics } from "@/lib/analytics";

export const DesktopNavigation: React.FC<{
  scrolled: boolean;
}> = ({ scrolled }) => {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex items-center justify-between w-full max-w-7xl mx-auto px-6 sm:px-8">
      
      {/* ✦ 1. BRAND OBLONG PILL LOGO (LEFT) ✦ */}
      <Link
        href="/"
        onClick={() => analytics.trackNavigation("/", "navbar")}
        className="group select-none cursor-pointer flex items-center gap-2.5"
        aria-label="Aethel Home"
      >
        <div className="h-8 px-3.5 rounded-full border-[2.5px] border-black bg-white flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-105">
          <span className="font-extrabold text-xs tracking-wider text-black">ÆTHEL</span>
        </div>
      </Link>

      {/* ✦ 2. CENTER FLOATING PILL NAVIGATION TRAY ✦ */}
      <nav
        aria-label="Global Navigation"
        className="flex items-center gap-7 px-7 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-black/5 shadow-[0_2px_16px_rgba(0,0,0,0.04)] transition-all duration-300"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => analytics.trackNavigation(item.href, "navbar")}
              aria-current={isActive ? "page" : undefined}
              className={`text-[13px] font-medium transition-colors select-none ${
                isActive
                  ? "text-black font-semibold"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* ✦ 3. HIRE TEAM PILL (RIGHT) ✦ */}
      <div className="flex items-center gap-3">
        <Link
          href={PRIMARY_CTA.href}
          onClick={() => analytics.trackCTA(PRIMARY_CTA.label, "navbar", PRIMARY_CTA.href)}
          className="group inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-black/5 shadow-[0_2px_16px_rgba(0,0,0,0.04)] hover:shadow-md transition-all select-none cursor-pointer"
        >
          <div className="w-7 h-7 rounded-lg bg-black text-white flex items-center justify-center transition-transform group-hover:scale-105">
            <span className="w-2 h-2 rounded-full bg-white" />
          </div>
          <span className="text-[13px] font-semibold text-black tracking-tight">
            {PRIMARY_CTA.label}
          </span>
        </Link>
      </div>

    </div>
  );
};
