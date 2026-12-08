"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const IT_NAV_LINKS = [
  { label: "Overview", href: "/it-consultancy" },
  { label: "Projects", href: "/work" },
  { label: "About", href: "/about" },
];

const NUTRITION_NAV_LINKS = [
  { label: "Nutrition", href: "/nutrition" },
  { label: "About", href: "/about" },
  { label: "Switch Industry", href: "/" },
];

export function SpartanNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isShowPage = pathname === "/";
  const isNutritionTheme = pathname?.startsWith("/nutrition");
  const navLinks = isNutritionTheme ? NUTRITION_NAV_LINKS : IT_NAV_LINKS;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isShowPage) {
    return null;
  }

  return (
    <>
      <div className="h-16 sm:h-20 w-full shrink-0" aria-hidden="true" />
      {/* ✦ FULL-WIDTH TOP BAR: SOLID BACKGROUND SO NO CONTENT EVER SHOWS BEHIND IT ✦ */}
      <header
        className={`fixed top-0 inset-x-0 z-50 w-full border-b transition-colors transition-shadow duration-300 ${
          isNutritionTheme
            ? "bg-[#f3ede2] border-[#3b281e]/12"
            : "bg-[#eef0f2] border-black/[0.08]"
        } ${
          scrolled ? "shadow-[0_4px_20px_rgba(0,0,0,0.04)]" : ""
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 h-16 sm:h-20 flex items-center justify-between">
          {/* LEFT: BRAND / LOGO */}
          <Link
            href="/"
            className="flex items-center group select-none shrink-0"
            aria-label="Aethelsolutions Private Limited Home"
          >
            <img
              src="/images/aethel-logo-mono.png"
              alt="Aethel"
              width={428}
              height={526}
              className="h-9 sm:h-11 w-auto object-contain opacity-95 group-hover:opacity-100 transition-opacity"
            />
          </Link>

          {/* CENTER: DESKTOP NAVIGATION LINKS */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const isActive =
                (link.href === "/it-consultancy" && pathname?.startsWith("/it-consultancy")) ||
                (link.href === "/nutrition" && pathname?.startsWith("/nutrition")) ||
                (link.href === "/work" &&
                  (pathname?.startsWith("/work") || pathname?.startsWith("/projects"))) ||
                (link.href === "/about" && pathname?.startsWith("/about"));
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-[13.5px] lg:text-[14px] font-medium px-3.5 py-1.5 rounded-full transition-all ${
                    isActive
                      ? isNutritionTheme
                        ? "bg-[#3b281e] text-[#faf6ef]"
                        : "bg-[#1a1a1a] text-white"
                      : isNutritionTheme
                      ? "text-[#7a5d4e] hover:text-[#3b281e] hover:bg-[#3b281e]/[0.06]"
                      : "text-neutral-600 hover:text-black hover:bg-black/[0.04]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: CTA BUTTON & MOBILE TOGGLE */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/contact"
              className={`inline-flex items-center gap-1.5 sm:gap-2 text-white px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[12.5px] sm:text-[13.5px] font-semibold whitespace-nowrap transition-all shadow-xs hover:shadow-md group cursor-pointer ${
                isNutritionTheme
                  ? "bg-[#6b422b] hover:bg-[#573420]"
                  : "bg-[#1a1a1a] hover:bg-black"
              }`}
            >
              <span className="text-[10px] text-white/80 group-hover:scale-110 transition-transform">
                ✦
              </span>
              <span>{isNutritionTheme ? "Early Access" : "Start Project"}</span>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-full bg-white border border-black/[0.08] p-2 text-neutral-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              <span
                className={`w-3.5 h-0.5 bg-neutral-900 rounded-full transition-transform ${
                  mobileMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
                }`}
              />
              <span
                className={`w-3.5 h-0.5 bg-neutral-900 rounded-full transition-opacity my-0.5 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`w-3.5 h-0.5 bg-neutral-900 rounded-full transition-transform ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"
                }`}
              />
            </button>
          </div>
        </div>

        {/* ✦ MOBILE MENU DROPDOWN (FULL WIDTH SLIDE-DOWN) ✦ */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden w-full border-t px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200 ${
              isNutritionTheme
                ? "border-[#3b281e]/12 bg-[#f3ede2]"
                : "border-black/[0.06] bg-[#eef0f2]"
            }`}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[17px] font-medium text-neutral-700 hover:text-black py-1 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
