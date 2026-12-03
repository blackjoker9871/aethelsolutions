"use client";

import React from "react";
import Image from "next/image";
import { Project, PROJECT_STATUS_META } from "@/data/projects";

interface ProjectVisualFrameProps {
  project: Project;
  variant?: "featured" | "archive" | "hero";
  priority?: boolean;
  className?: string;
}

/**
 * Renders verified project product imagery where available, and a crisp,
 * typographic studio specification plate when visual documentation is pending.
 */
export function ProjectVisualFrame({
  project,
  variant = "featured",
  priority = false,
  className = "",
}: ProjectVisualFrameProps) {
  const aspectClass =
    variant === "hero"
      ? "aspect-[16/9]"
      : variant === "featured"
        ? "aspect-[16/10]"
        : "aspect-[16/11]";

  const radiusClass =
    variant === "archive" ? "rounded-[18px]" : "rounded-[24px]";

  if (project.coverImage) {
    return (
      <div
        className={`relative w-full ${aspectClass} ${radiusClass} overflow-hidden bg-[#e5e8ea] border border-black/[0.08] shadow-[0_18px_45px_rgba(0,0,0,0.06)] group ${className}`}
      >
        <Image
          src={project.coverImage}
          alt={`${project.title} — ${project.industry} project showcase`}
          fill
          priority={priority}
          loading={priority ? "eager" : undefined}
          sizes={
            variant === "hero"
              ? "(max-width: 768px) 100vw, 1280px"
              : variant === "featured"
                ? "(max-width: 1024px) 100vw, 60vw"
                : "(max-width: 768px) 100vw, 45vw"
          }
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  const isDarkPlate = project.featured || project.portfolioGroup === "aethel-labs";

  return (
    <div
      className={`relative w-full ${aspectClass} ${radiusClass} overflow-hidden border ${
        variant === "archive" ? "p-5 sm:p-6" : "p-7 sm:p-10"
      } flex flex-col justify-between transition-colors duration-300 ${
        isDarkPlate
          ? "bg-[#1a1a1a] text-white border-black/[0.12] shadow-[0_18px_45px_rgba(0,0,0,0.08)]"
          : "bg-white text-[#1a1a1a] border-black/[0.08]"
      } ${className}`}
    >
      <div
        className={`flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.14em] shrink-0 ${
          isDarkPlate ? "text-neutral-400" : "text-neutral-500"
        }`}
      >
        <span>{project.indexCode}</span>
        <span className={isDarkPlate ? "text-white font-semibold" : "text-[#1a1a1a] font-semibold"}>
          {PROJECT_STATUS_META[project.status].label}
        </span>
      </div>

      <div className="my-auto py-2">
        <div
          className={`font-bold tracking-[-0.035em] leading-[1.08] ${
            variant === "archive"
              ? "text-xl sm:text-2xl line-clamp-2"
              : "text-2xl sm:text-4xl lg:text-[40px] line-clamp-3"
          }`}
        >
          {project.categories[0]}
        </div>
      </div>

      <div
        className={`pt-3 border-t flex items-center justify-between gap-2 text-[11px] font-mono shrink-0 ${
          isDarkPlate
            ? "border-white/12 text-neutral-400"
            : "border-black/[0.08] text-neutral-500"
        }`}
      >
        <span className="truncate">
          {project.technologies.slice(0, 2).join(" · ")}
        </span>
        <span className="shrink-0">{project.year}</span>
      </div>
    </div>
  );
}
