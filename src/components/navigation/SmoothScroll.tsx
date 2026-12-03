"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Enables hardware-interpolated smooth wheel & anchor scrolling across the app
 * while honoring prefers-reduced-motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const headerOffset = window.innerWidth >= 640 ? -80 : -64;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      anchors: {
        offset: headerOffset,
      },
      respectReducedMotion: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
