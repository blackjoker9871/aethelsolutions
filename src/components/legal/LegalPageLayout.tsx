"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StudioFooter } from "@/components/navigation/StudioFooter";

export interface LegalSectionItem {
  id: string;
  num: string;
  title: string;
  content: React.ReactNode;
}

export interface LegalPageProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSectionItem[];
  currentPath: string;
}

const LEGAL_NAV = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Return & Refund Policy", href: "/refund-policy" },
  { name: "Disclaimer", href: "/disclaimer" },
  { name: "Cookie Policy", href: "/cookie-policy" },
  { name: "Grievance Redressal", href: "/grievance" },
];

export const LegalPageLayout: React.FC<LegalPageProps> = ({
  title,
  subtitle,
  lastUpdated,
  sections,
  currentPath,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(
    sections[0]?.id || ""
  );

  return (
    <main id="main-content" className="w-full min-h-screen bg-[#eef0f2] text-[#1a1a1a] flex flex-col justify-between">
      <div className="w-full pt-12 sm:pt-16 pb-20 sm:pb-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          {/* 1. Editorial Legal Header */}
          <div className="pb-10 border-b border-black/[0.08] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
                // LEGAL &amp; GOVERNANCE
              </p>
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                UPDATED {lastUpdated} · AETHELSOLUTIONS PRIVATE LIMITED
              </span>
            </div>

            <h1 className="text-[36px] sm:text-[52px] lg:text-[64px] font-bold tracking-[-0.035em] leading-[1.04] text-[#1a1a1a]">
              {title}
            </h1>

            <p className="text-[15.5px] sm:text-[17px] text-neutral-600 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* 2. Policy Switcher Pills */}
          <div className="py-6 border-b border-black/[0.08] flex flex-wrap items-center gap-2">
            {LEGAL_NAV.map((item) => {
              const isCurrent = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-mono font-medium transition-colors whitespace-nowrap ${
                    isCurrent
                      ? "bg-[#1a1a1a] text-white"
                      : "bg-white border border-black/[0.08] text-neutral-600 hover:text-[#1a1a1a] hover:border-black/20"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* 3. Sticky TOC + Reading Sections */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <aside className="hidden lg:block lg:col-span-4 sticky top-24">
              <div className="rounded-[24px] bg-white border border-black/[0.08] p-6 space-y-4">
                <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-neutral-400 pb-3 border-b border-black/[0.08]">
                  // Contents
                </div>

                <nav className="space-y-1 max-h-[58vh] overflow-y-auto pr-1">
                  {sections.map((sec) => {
                    const isActive = activeSectionId === sec.id;
                    return (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        onClick={() => setActiveSectionId(sec.id)}
                        className={`px-3 py-2 rounded-xl text-[12px] font-mono flex items-start gap-2.5 transition-colors ${
                          isActive
                            ? "bg-[#eef0f2] text-[#1a1a1a] font-semibold"
                            : "text-neutral-500 hover:text-[#1a1a1a] hover:bg-[#f8f9fa]"
                        }`}
                      >
                        <span className="text-[11px] text-neutral-400 shrink-0">
                          {sec.num}
                        </span>
                        <span className="line-clamp-1">{sec.title}</span>
                      </a>
                    );
                  })}
                </nav>

                <div className="pt-4 border-t border-black/[0.08] text-[11px] font-mono text-neutral-500 space-y-1">
                  <div>Aethelsolutions Private Limited</div>
                  <div>aethel.officialdesk@gmail.com</div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-5">
              {sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="rounded-[24px] bg-white border border-black/[0.08] p-6 sm:p-8 space-y-3 scroll-mt-24 select-text"
                >
                  <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-400 font-semibold">
                    {sec.num}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1a1a1a] tracking-tight">
                    {sec.title}
                  </h2>
                  <div className="text-[14.5px] sm:text-[15.5px] text-neutral-600 leading-relaxed space-y-3 pt-1">
                    {sec.content}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>

      <StudioFooter />
    </main>
  );
};
