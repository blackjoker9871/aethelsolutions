"use client";

import React, { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  Project,
  ProjectCategory,
  PROJECT_CATEGORIES,
  PORTFOLIO_GROUPS,
} from "@/data/projects";
import { StatusBadge } from "./StatusBadge";
import { ProjectVisualFrame } from "./ProjectVisualFrame";
import { useEditorialGsap } from "./useEditorialGsap";

interface WorkProjectIndexProps {
  projects: Project[];
}

type FilterOption = "All Work" | ProjectCategory;

const ALL_FILTERS: FilterOption[] = ["All Work", ...PROJECT_CATEGORIES];

function ProjectIndexCard({
  project,
  isWide = false,
}: {
  project: Project;
  isWide?: boolean;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25 }}
      className={`group bg-[#eef0f2]/55 rounded-[22px] p-4 sm:p-5 border border-black/[0.08] hover:border-[#1a1a1a]/30 hover:bg-white transition-all flex flex-col justify-between ${
        isWide ? "md:col-span-2" : ""
      }`}
    >
      <Link
        href={`/work/${project.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
      >
        <ProjectVisualFrame project={project} variant="archive" />
      </Link>

      <div className="pt-5 px-1 pb-1 flex-1 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500 font-semibold">
            {project.indexCode} · {project.industry}
          </span>
          <StatusBadge status={project.status} />
        </div>

        <div className="flex items-end justify-between gap-4">
          <h3 className="text-2xl sm:text-[28px] font-bold tracking-[-0.03em] leading-tight text-[#1a1a1a]">
            <Link
              href={`/work/${project.slug}`}
              className="hover:opacity-75 transition-opacity"
            >
              {project.title}
            </Link>
          </h3>

          <Link
            href={`/work/${project.slug}`}
            aria-label={`Open ${project.title} case study`}
            className="w-9 h-9 rounded-full bg-white border border-black/[0.08] group-hover:bg-[#1a1a1a] group-hover:text-white flex items-center justify-center text-[#1a1a1a] transition-colors shrink-0"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function WorkProjectIndex({ projects }: WorkProjectIndexProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All Work");
  const containerRef = useRef<HTMLElement>(null);
  useEditorialGsap(containerRef);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All Work") return projects;
    return projects.filter((p) => p.categories.includes(activeFilter));
  }, [projects, activeFilter]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Work": projects.length };
    for (const cat of PROJECT_CATEGORIES) {
      counts[cat] = projects.filter((p) => p.categories.includes(cat)).length;
    }
    return counts;
  }, [projects]);

  return (
    <section
      ref={containerRef}
      id="complete-index"
      aria-label="Complete Project Index and Category Filters"
      className="w-full bg-[#FFFFFF] text-[#1a1a1a] py-20 sm:py-24 border-y border-black/[0.08] scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div
          data-reveal
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-black/[0.08]"
        >
          <div>
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2">
              // 02 COMPLETE ARCHIVE
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06]">
              <span className="text-neutral-400 font-semibold">All </span>
              <span className="text-[#1a1a1a]">Projects.</span>
            </h2>
          </div>

          <span className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500">
            {filteredProjects.length} ENTRIES
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div
          id="project-filters"
          className="py-7 border-b border-black/[0.08]"
        >
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {ALL_FILTERS.map((category) => {
              const isActive = activeFilter === category;
              const count = categoryCounts[category] ?? 0;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-2 rounded-full text-xs font-medium tracking-tight border transition-all cursor-pointer inline-flex items-center gap-2 ${
                    isActive
                      ? "bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-xs"
                      : "bg-[#eef0f2] text-neutral-700 border-black/[0.06] hover:border-[#1a1a1a]/30 hover:text-[#1a1a1a]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      isActive ? "text-neutral-300" : "text-neutral-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {activeFilter === "All Work" ? (
          <div className="divide-y divide-black/[0.08]">
            {PORTFOLIO_GROUPS.map((group) => {
              const groupProjects = projects.filter(
                (p) => p.portfolioGroup === group.id
              );
              if (groupProjects.length === 0) return null;

              return (
                <div key={group.id} className="py-12 sm:py-16 space-y-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#1a1a1a]">
                      {group.label}
                    </h3>
                    <span className="text-xs font-mono text-neutral-400 uppercase tracking-[0.14em]">
                      {String(groupProjects.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                    {groupProjects.map((project, idx) => (
                      <ProjectIndexCard
                        key={project.slug}
                        project={project}
                        isWide={groupProjects.length >= 4 && idx === 0}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="pt-10 pb-4">
            <AnimatePresence mode="popLayout">
              {filteredProjects.length > 0 ? (
                <motion.div
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
                >
                  {filteredProjects.map((project, idx) => (
                    <ProjectIndexCard
                      key={project.slug}
                      project={project}
                      isWide={filteredProjects.length >= 4 && idx === 0}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-14 px-8 rounded-[22px] border border-black/[0.08] bg-[#eef0f2] text-center space-y-3"
                >
                  <p className="text-base font-semibold text-[#1a1a1a]">
                    No entries under &ldquo;{activeFilter}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("All Work")}
                    className="text-xs font-mono uppercase tracking-[0.14em] text-[#1a1a1a] underline cursor-pointer"
                  >
                    RESET
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
