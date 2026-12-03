"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";
import { StatusBadge } from "./StatusBadge";
import { ProjectVisualFrame } from "./ProjectVisualFrame";
import { useEditorialGsap } from "./useEditorialGsap";

interface FeaturedWorkShowcaseProps {
  projects: Project[];
}

export function FeaturedWorkShowcase({ projects }: FeaturedWorkShowcaseProps) {
  const containerRef = useRef<HTMLElement>(null);
  useEditorialGsap(containerRef);

  if (projects.length === 0) return null;

  return (
    <section
      ref={containerRef}
      id="featured-work"
      aria-label="Featured Projects"
      className="w-full bg-[#eef0f2] text-[#1a1a1a] py-16 sm:py-24 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div
          data-reveal
          className="pb-8 border-b border-black/[0.08] mb-14 sm:mb-20"
        >
          <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2">
            // 01 FEATURED
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06]">
            <span className="text-neutral-400 font-semibold">Selected </span>
            <span className="text-[#1a1a1a]">Systems.</span>
          </h2>
        </div>

        <div className="space-y-20 sm:space-y-28">
          {projects.map((project, index) => {
            const isVisualLeft = index % 2 === 0;
            const isHeroFullBleed = index === 2;

            if (isHeroFullBleed) {
              return (
                <article
                  key={project.slug}
                  data-reveal
                  className="space-y-8 pb-14 sm:pb-20 border-b border-black/[0.08]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                      {project.indexCode} · {project.industry}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>

                  <Link
                    href={`/work/${project.slug}`}
                    className="block group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
                  >
                    <ProjectVisualFrame project={project} variant="hero" />
                  </Link>

                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-2">
                    <div className="max-w-2xl space-y-3">
                      <h3 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#1a1a1a]">
                        <Link
                          href={`/work/${project.slug}`}
                          className="hover:opacity-75 transition-opacity"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-3 bg-[#1a1a1a] hover:bg-[#282828] text-white rounded-2xl p-1.5 pr-5 shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all group self-start lg:self-end shrink-0"
                    >
                      <div className="w-9 h-9 rounded-[11px] bg-white flex items-center justify-center text-[#1a1a1a]">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <span className="text-[13.5px] font-semibold tracking-tight">
                        Case Study
                      </span>
                    </Link>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.slug}
                data-reveal
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  index < projects.length - 1
                    ? "pb-14 sm:pb-20 border-b border-black/[0.08]"
                    : ""
                }`}
              >
                <div
                  className={`lg:col-span-7 ${
                    isVisualLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="block group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
                  >
                    <ProjectVisualFrame
                      project={project}
                      variant="featured"
                      priority={index === 0}
                    />
                  </Link>
                </div>

                <div
                  className={`lg:col-span-5 space-y-6 ${
                    isVisualLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                      {project.indexCode} · {project.industry}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-[#1a1a1a]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="hover:opacity-75 transition-opacity"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-1">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-3 bg-[#1a1a1a] hover:bg-[#282828] text-white rounded-2xl p-1.5 pr-5 shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_6px_25px_rgba(0,0,0,0.2)] transition-all group"
                    >
                      <div className="w-9 h-9 rounded-[11px] bg-white flex items-center justify-center text-[#1a1a1a]">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <span className="text-[13.5px] font-semibold tracking-tight">
                        Case Study
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
