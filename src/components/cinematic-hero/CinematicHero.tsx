"use client";

import React, { useEffect, useRef, useState } from "react";

export function CinematicHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpacity, setVideoOpacity] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId: number;
    let isResetting = false;

    const monitorVideoFade = () => {
      if (!video || isResetting) {
        animationFrameId = requestAnimationFrame(monitorVideoFade);
        return;
      }

      const { currentTime, duration } = video;

      if (duration && !isNaN(duration) && duration > 0) {
        const FADE_DURATION = 0.5;

        if (currentTime < FADE_DURATION) {
          // Fade in over 0.5s at the start (opacity 0 to 1)
          const opacity = Math.min(1, Math.max(0, currentTime / FADE_DURATION));
          setVideoOpacity(opacity);
        } else if (duration - currentTime < FADE_DURATION) {
          // Fade out over 0.5s before the end (opacity 1 to 0)
          const opacity = Math.min(
            1,
            Math.max(0, (duration - currentTime) / FADE_DURATION)
          );
          setVideoOpacity(opacity);
        } else {
          setVideoOpacity(1);
        }
      }

      animationFrameId = requestAnimationFrame(monitorVideoFade);
    };

    animationFrameId = requestAnimationFrame(monitorVideoFade);

    // On ended event: set opacity to 0, wait 100ms, reset currentTime = 0, then play() again
    const handleEnded = () => {
      isResetting = true;
      setVideoOpacity(0);
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play().catch(() => {});
          isResetting = false;
        }
      }, 100);
    };

    video.addEventListener("ended", handleEnded);

    // Auto-start video safely
    video.play().catch(() => {});

    return () => {
      cancelAnimationFrame(animationFrameId);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#FFFFFF] font-body flex flex-col justify-between selection:bg-black selection:text-white">
      {/* ✦ 1. BACKGROUND VIDEO LAYER (z-0) ✦ */}
      <div
        className="absolute w-full z-0 pointer-events-none overflow-hidden"
        style={{
          top: "300px",
          inset: "auto 0 0 0",
          height: "calc(100% - 300px)",
        }}
      >
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
          className="w-full h-full object-cover"
          style={{
            opacity: videoOpacity,
            transition: "opacity 0.05s linear",
          }}
          muted
          playsInline
          preload="auto"
        />

        {/* Gradient overlays: absolute inset-0 bg-gradient-to-b from-background via-transparent to-background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF] via-transparent to-[#FFFFFF]" />
      </div>

      {/* ✦ 2. NAVIGATION BAR (z-10) ✦ */}
      <header className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          {/* Logo: "Aethera®" (with registered trademark symbol as superscript) */}
          <a
            href="/"
            className="font-display text-3xl tracking-tight text-[#000000] select-none hover:opacity-90 transition-opacity"
          >
            Aethera<sup className="text-sm font-normal align-super ml-0.5">&reg;</sup>
          </a>

          {/* Desktop Menu items */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-8 text-sm"
          >
            <a
              href="#home"
              className="text-[#000000] font-medium transition-colors hover:text-black"
            >
              Home
            </a>
            <a
              href="#studio"
              className="text-[#6F6F6F] transition-colors hover:text-[#000000]"
            >
              Studio
            </a>
            <a
              href="#about"
              className="text-[#6F6F6F] transition-colors hover:text-[#000000]"
            >
              About
            </a>
            <a
              href="#journal"
              className="text-[#6F6F6F] transition-colors hover:text-[#000000]"
            >
              Journal
            </a>
            <a
              href="#reach-us"
              className="text-[#6F6F6F] transition-colors hover:text-[#000000]"
            >
              Reach Us
            </a>
          </nav>

          {/* Navigation CTA button */}
          <div className="hidden md:flex items-center">
            <button
              type="button"
              className="rounded-full px-6 py-2.5 text-sm bg-[#000000] text-[#FFFFFF] hover:scale-[1.03] transition-transform duration-200 cursor-pointer shadow-sm"
            >
              Begin Journey
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-black focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <span className="sr-only">Open menu</span>
            <div className="w-6 h-4 flex flex-col justify-between">
              <span
                className={`h-0.5 w-full bg-black transition-transform ${
                  mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full bg-black transition-opacity ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full bg-black transition-transform ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md px-8 py-6 border-b border-black/5 flex flex-col gap-4 text-sm">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#000000] font-medium"
            >
              Home
            </a>
            <a
              href="#studio"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#6F6F6F]"
            >
              Studio
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#6F6F6F]"
            >
              About
            </a>
            <a
              href="#journal"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#6F6F6F]"
            >
              Journal
            </a>
            <a
              href="#reach-us"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#6F6F6F]"
            >
              Reach Us
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full px-6 py-2.5 text-sm bg-[#000000] text-[#FFFFFF] w-fit mt-2"
            >
              Begin Journey
            </button>
          </div>
        )}
      </header>

      {/* ✦ 3. HERO SECTION (z-10) ✦ */}
      <main
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 pb-40 my-auto"
        style={{
          paddingTop: "calc(8rem - 75px)",
        }}
      >
        {/* Headline */}
        <h1
          className="font-display text-5xl sm:text-7xl md:text-8xl max-w-7xl font-normal leading-[0.95] text-[#000000] animate-fade-rise select-none"
          style={{
            letterSpacing: "-2.46px",
          }}
        >
          Beyond <span className="italic text-[#6F6F6F]">silence,</span> we build{" "}
          <span className="italic text-[#6F6F6F]">the eternal.</span>
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-[#6F6F6F] animate-fade-rise-delay">
          Building platforms for brilliant minds, fearless makers, and thoughtful souls.
          Through the noise, we craft digital havens for deep work and pure flows.
        </p>

        {/* Hero CTA Button */}
        <button
          type="button"
          className="rounded-full px-14 py-5 text-base mt-12 bg-[#000000] text-[#FFFFFF] hover:scale-[1.03] transition-transform duration-200 animate-fade-rise-delay-2 cursor-pointer shadow-lg hover:shadow-xl"
        >
          Begin Journey
        </button>
      </main>

      {/* Subtle bottom spacer */}
      <div className="relative z-10 h-6" />
    </div>
  );
}
