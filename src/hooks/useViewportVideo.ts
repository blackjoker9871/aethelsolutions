"use client";

import { useEffect, RefObject } from "react";

/**
 * Plays a video cleanly when its section settles in the viewport.
 * Debouncing play() avoids waking hardware decoders mid-scroll during rapid
 * wheel inertia, while immediate pause() ensures at most one stream decodes.
 */
export function useViewportVideo(
  sectionRef: RefObject<HTMLElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>,
  threshold = 0.25
) {
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    let playTimer: ReturnType<typeof setTimeout> | null = null;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (resetTimer) {
              clearTimeout(resetTimer);
              resetTimer = null;
            }
            if (playTimer) clearTimeout(playTimer);
            playTimer = setTimeout(() => {
              if (video.ended) {
                video.currentTime = 0;
              }
              const playPromise = video.play();
              if (playPromise !== undefined) {
                playPromise.catch(() => {});
              }
            }, 130);
          } else {
            if (playTimer) {
              clearTimeout(playTimer);
              playTimer = null;
            }
            video.pause();
            if (resetTimer) clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
              if (video.paused && video.currentTime > 0) {
                video.currentTime = 0;
              }
            }, 350);
          }
        });
      },
      { threshold }
    );

    observer.observe(section);

    return () => {
      if (playTimer) clearTimeout(playTimer);
      if (resetTimer) clearTimeout(resetTimer);
      observer.disconnect();
    };
  }, [sectionRef, videoRef, threshold]);
}
