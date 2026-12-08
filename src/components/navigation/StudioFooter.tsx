import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const IT_EXPLORE_LINKS = [
  { label: "IT & Consultancy", href: "/it-consultancy" },
  { label: "Projects", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Start Project", href: "/contact" },
  { label: "Aethel Hub", href: "/" },
];

const NUTRITION_EXPLORE_LINKS = [
  { label: "Nutrition & Dietetics", href: "/nutrition" },
  { label: "About", href: "/about" },
  { label: "Early Access", href: "/contact" },
  { label: "Aethel Hub", href: "/" },
];

const ESSENTIAL_LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Return & Refund Policy", href: "/refund-policy" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Grievance Redressal", href: "/grievance" },
];

interface StudioFooterProps {
  theme?: "monochrome" | "nutrition";
}

export function StudioFooter({ theme = "monochrome" }: StudioFooterProps) {
  const isNutrition = theme === "nutrition";
  const exploreLinks = isNutrition ? NUTRITION_EXPLORE_LINKS : IT_EXPLORE_LINKS;
  return (
    <footer
      className={`w-full border-t pt-16 sm:pt-20 pb-10 sm:pb-12 select-none ${
        isNutrition
          ? "bg-[#f3ede2] text-[#3b281e] border-[#3b281e]/12"
          : "bg-[#eef0f2] text-[#1a1a1a] border-black/[0.08]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div
          className={`grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b ${
            isNutrition ? "border-[#3b281e]/12" : "border-black/[0.08]"
          }`}
        >
          {/* Brand & Direct Enquiry */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <Link href="/" className="inline-flex items-center gap-3.5 group">
                <img
                  src="/images/aethel-logo-mono.png"
                  alt="Aethel"
                  width={428}
                  height={526}
                  className="h-10 w-auto object-contain shrink-0 opacity-95 group-hover:opacity-100 transition-opacity"
                />
                <div>
                  <div className="font-bold text-[15px] tracking-tight text-[#1a1a1a]">
                    Aethelsolutions Private Limited
                  </div>
                  <div className="text-[10.5px] font-mono text-neutral-500 uppercase tracking-[0.14em]">
                    AI Automation &amp; Custom Software Engineering
                  </div>
                </div>
              </Link>

              <p className="mt-5 text-[14.5px] text-neutral-600 leading-relaxed max-w-sm">
                Engineering bespoke AI workflows, automation infrastructure, and software systems built around real operations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className={`inline-flex items-center gap-2 rounded-full text-white px-4 py-2 text-[12px] font-mono uppercase tracking-[0.12em] font-semibold transition-colors ${
                  isNutrition
                    ? "bg-[#6b422b] hover:bg-[#573420]"
                    : "bg-[#1a1a1a] hover:bg-black"
                }`}
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="mailto:aethel.officialdesk@gmail.com"
                className={`inline-flex items-center rounded-full bg-white border px-4 py-2 text-[12px] font-mono transition-colors ${
                  isNutrition
                    ? "border-[#3b281e]/15 text-[#5e483c] hover:text-[#3b281e] hover:border-[#3b281e]/35"
                    : "border-black/[0.08] hover:border-black/20 text-neutral-700 hover:text-[#1a1a1a]"
                }`}
              >
                aethel.officialdesk@gmail.com
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400 font-semibold">
              // Navigation
            </div>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-2.5">
              {exploreLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[14px] font-medium text-neutral-600 hover:text-[#1a1a1a] transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Essential Legal Pages */}
          <div className="md:col-span-4 space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400 font-semibold">
              // Essential Policies
            </div>
            <nav aria-label="Legal & Policy Links" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5">
              {ESSENTIAL_LEGAL_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[14px] font-medium text-neutral-600 hover:text-[#1a1a1a] transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Legal & Copyright Strip */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono text-neutral-500">
          <div>
            © {new Date().getFullYear()} Aethelsolutions Private Limited. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 uppercase tracking-[0.08em]">
            <Link href="/terms" className="hover:text-[#1a1a1a] transition-colors">
              Terms
            </Link>
            <Link href="/refund-policy" className="hover:text-[#1a1a1a] transition-colors">
              Return &amp; Refund
            </Link>
            <Link href="/privacy" className="hover:text-[#1a1a1a] transition-colors">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
