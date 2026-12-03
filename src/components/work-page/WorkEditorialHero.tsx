"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { getPublishedProjects } from "@/data/projects";
import { useViewportVideo } from "@/hooks/useViewportVideo";

export function WorkEditorialHero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const allProjects = getPublishedProjects();
  const clientCount = allProjects.filter(
    (p) => p.portfolioGroup === "client-work"
  ).length;
  const systemsCount = allProjects.filter(
    (p) => p.portfolioGroup === "systems-in-development"
  ).length;
  const labsCount = allProjects.filter(
    (p) => p.portfolioGroup === "aethel-labs"
  ).length;

  useViewportVideo(heroRef, videoRef, 0.15);

  useEffect(() => {
    const container = heroRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-label="Selected Work Editorial Introduction"
      className="relative w-full min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex flex-col md:flex-row md:items-center bg-[#eef0f2] text-[#1a1a1a] overflow-clip [contain:layout_paint] border-b border-black/[0.08]"
    >
      {/* Background Full-Screen Kinetic System Video (Top on Mobile, Right-Weighted Full-Bleed on Desktop) */}
      <div className="relative md:absolute md:inset-0 w-full h-[38vh] min-h-[250px] md:h-full z-0 pointer-events-none overflow-clip isolate">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/images/work-hero-poster.jpg"
          onEnded={(e) => {
            e.currentTarget.pause();
          }}
          className="w-full h-full object-cover object-[82%_center] md:object-[right_center] transform-gpu will-change-transform"
        >
          <source src="/videos/work-hero-desktop.mp4?v=2" type="video/mp4" />
        </video>

        {/* Desktop: Solid #eef0f2 left blend extending smoothly past x=50% to cover mid-frame seam */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-[62%] lg:w-[61%] bg-gradient-to-r from-[#eef0f2] via-[#eef0f2] via-[83%] to-transparent pointer-events-none" />

        {/* Mobile: Clean bottom fade into content */}
        <div className="md:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#eef0f2] to-transparent pointer-events-none" />

        {/* Subtle top & bottom edge feathers */}
        <div className="hidden md:block absolute top-0 inset-x-0 h-14 bg-gradient-to-b from-[#eef0f2]/85 to-transparent pointer-events-none" />
        <div className="hidden md:block absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#eef0f2] to-transparent pointer-events-none" />
      </div>

      {/* Left-Aligned Hero Content (Zero overlap with right-side moving modules) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-8 md:py-16 flex justify-start">
        <div className="w-full md:w-[54%] lg:w-[49%] max-w-xl flex flex-col items-start text-left">
          <p
            data-hero-reveal
            className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-4"
          >
            // SELECTED WORK · 2026 — PRESENT
          </p>

          <h1
            data-hero-reveal
            className="text-[38px] sm:text-[52px] lg:text-[62px] xl:text-[66px] font-bold tracking-[-0.04em] leading-[1.02]"
          >
            <span className="text-neutral-400 block mb-1 font-semibold">
              Ideas become systems.
            </span>
            <span className="text-[#1a1a1a] block font-bold">
              Systems move businesses.
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mt-5 text-[15px] sm:text-[16.5px] text-neutral-600 font-normal leading-relaxed max-w-md"
          >
            Custom software, AI automation, and digital platforms built around real operations.
          </p>

          <div data-hero-reveal className="mt-7">
            <a
              href="#featured-work"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-black/[0.08] text-[11px] font-mono uppercase tracking-[0.14em] text-[#1a1a1a] shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:bg-[#1a1a1a] hover:text-white transition-colors group"
            >
              <span>EXPLORE PROJECTS</span>
              <ArrowDown
                className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div
            data-hero-reveal
            className="mt-8 pt-6 border-t border-black/[0.08] w-full max-w-md flex flex-wrap items-center gap-8 sm:gap-11"
          >
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                Client
              </div>
              <div className="mt-1 text-2xl font-bold tracking-tight text-[#1a1a1a] tabular-nums">
                {String(clientCount).padStart(2, "0")}
              </div>
            </div>
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                Active Builds
              </div>
              <div className="mt-1 text-2xl font-bold tracking-tight text-[#1a1a1a] tabular-nums">
                {String(systemsCount).padStart(2, "0")}
              </div>
            </div>
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                Aethel Labs
              </div>
              <div className="mt-1 text-2xl font-bold tracking-tight text-neutral-400 tabular-nums">
                {String(labsCount).padStart(2, "0")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
