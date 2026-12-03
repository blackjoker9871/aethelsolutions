"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { Project, ProjectGalleryItem } from "@/data/projects";
import { StatusBadge } from "./StatusBadge";
import { ProjectVisualFrame } from "./ProjectVisualFrame";
import { useEditorialGsap } from "./useEditorialGsap";

interface CaseStudyViewProps {
  project: Project;
  relatedProjects: Project[];
  nextProject?: Project;
}

export function CaseStudyView({
  project,
  relatedProjects,
  nextProject,
}: CaseStudyViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lightboxImage, setLightboxImage] = useState<ProjectGalleryItem | null>(
    null
  );

  useEditorialGsap(containerRef);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="w-full bg-[#eef0f2] text-[#1a1a1a]"
    >
      {/* 1. PROJECT INTRODUCTION & META */}
      <header className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 lg:pt-18 pb-12 sm:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/[0.08]">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-neutral-600 hover:text-[#1a1a1a] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Work</span>
          </Link>

          <span className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
            // AETHEL / WORK / CASE STUDY {project.indexCode}
          </span>
        </div>

        <div className="pt-10 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={project.status} />
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500">
                {project.industry} · {project.year}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.035em] leading-[1.04] text-[#1a1a1a]">
              {project.title}
            </h1>

            <p className="text-lg sm:text-2xl text-neutral-600 leading-relaxed max-w-3xl font-normal">
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-black/[0.08] lg:pl-8 space-y-4 text-sm">
            {project.client && (
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-400 mb-0.5">
                  Client / Entity
                </div>
                <div className="font-semibold text-[#1a1a1a]">
                  {project.client}
                </div>
              </div>
            )}
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-400 mb-0.5">
                Industry
              </div>
              <div className="font-semibold text-[#1a1a1a]">
                {project.industry}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-400 mb-1.5">
                Categories
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.categories.map((cat) => (
                  <span
                    key={cat}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-neutral-700"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. HERO VISUAL */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-12 sm:pb-16">
        <ProjectVisualFrame project={project} variant="hero" priority />
        {project.coverCaption && (
          <p className="mt-3 text-xs font-mono text-neutral-500">
            {project.coverCaption}
          </p>
        )}
      </section>

      {/* 3. CORE 3-PART ENGINEERING SUMMARY */}
      <section className="bg-[#FFFFFF] border-y border-black/[0.08] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x md:divide-black/[0.08]">
          <div data-reveal className="md:pr-6 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              01 // What Problem Existed
            </div>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              {project.problemSummary}
            </p>
          </div>
          <div data-reveal className="md:px-6 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              02 // What Aethel Built
            </div>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              {project.builtSummary}
            </p>
          </div>
          <div data-reveal className="md:pl-6 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              03 // Value Provided
            </div>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              {project.valueSummary}
            </p>
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL CASE STUDY CHAPTERS */}
      <article className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* Overview & Business Challenge */}
        <section
          data-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-black/[0.08]"
        >
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              // 01 CONTEXT &amp; CHALLENGE
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
              Overview &amp; Problem Space
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-8 text-base sm:text-lg text-neutral-700 leading-relaxed">
            <div className="space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                Overview
              </h3>
              <p>{project.overview}</p>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                Business Challenge
              </h3>
              <p>{project.challenge}</p>
            </div>

            {project.understanding && (
              <div className="p-6 sm:p-8 rounded-[20px] bg-white border border-black/[0.08] space-y-2 shadow-[0_8px_24px_rgba(0,0,0,0.03)]">
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#1a1a1a] font-semibold">
                  // Our Understanding
                </h3>
                <p className="text-base text-neutral-700 leading-relaxed">
                  {project.understanding}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Architecture & Development Approach */}
        <section
          data-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-black/[0.08]"
        >
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              // 02 ENGINEERING &amp; EXECUTION
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
              Architecture &amp; Approach
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-2.5 text-base sm:text-lg text-neutral-700 leading-relaxed">
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                Development Approach
              </h3>
              <p>{project.approach}</p>
            </div>

            <div className="space-y-2.5 text-base sm:text-lg text-neutral-700 leading-relaxed">
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                System Implementation
              </h3>
              <p>{project.solution}</p>
            </div>

            {project.architecture && project.architecture.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                  Solution Architecture Components
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.architecture.map((item, idx) => (
                    <div
                      key={item}
                      className="p-5 rounded-2xl bg-white border border-black/[0.08] flex items-start gap-3"
                    >
                      <span className="text-xs font-mono font-semibold text-neutral-400 shrink-0 pt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm text-[#1a1a1a] leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.features && project.features.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                  Features &amp; Capabilities
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-sm text-neutral-700 flex items-start gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] mt-2 shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Optional Video Demonstrations */}
        {project.videos && project.videos.length > 0 && (
          <section
            data-reveal
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-black/[0.08]"
          >
            <div className="lg:col-span-4 space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
                // 03 DEMONSTRATION
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
                Video Walkthrough
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8">
              {project.videos.map((vid) => (
                <div key={vid.src} className="space-y-3">
                  <div className="rounded-[24px] border border-black/[0.08] bg-[#1a1a1a] overflow-hidden aspect-video shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={vid.poster}
                      className="w-full h-full object-cover"
                    >
                      <source src={vid.src} type="video/mp4" />
                    </video>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#1a1a1a]">
                      {vid.title}
                    </div>
                    {vid.caption && (
                      <p className="text-xs text-neutral-500 mt-0.5">
                        {vid.caption}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Optional Image Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section
            data-reveal
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-black/[0.08]"
          >
            <div className="lg:col-span-4 space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
                // VISUAL DOCUMENTATION
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
                Interface &amp; System Views
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.gallery.map((img) => (
                <figure key={img.src} className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setLightboxImage(img)}
                    className="relative w-full aspect-[16/10] rounded-[20px] bg-white border border-black/[0.08] overflow-hidden block cursor-zoom-in group"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>
                  {img.caption && (
                    <figcaption className="text-xs font-mono text-neutral-500">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Technology, Verified Outcome & Credits */}
        <section
          data-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              // SPECIFICATION &amp; OUTCOME
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
              Stack, Status &amp; Credits
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-2 rounded-full bg-white border border-black/[0.08] text-xs font-mono text-[#1a1a1a]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.outcome && (
              <div className="p-6 sm:p-8 rounded-[22px] bg-white border border-black/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.04)] space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                    // Verified Status &amp; Outcome
                  </h3>
                  <StatusBadge status={project.status} />
                </div>
                <p className="text-base text-neutral-700 leading-relaxed">
                  {project.outcome}
                </p>
              </div>
            )}

            {project.credits && project.credits.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-black/[0.08]">
                {project.credits.map((credit) => (
                  <div key={credit.role}>
                    <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-400">
                      {credit.role}
                    </div>
                    <div className="text-sm font-semibold text-[#1a1a1a] mt-0.5">
                      {credit.detail}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </article>

      {/* 5. RELATED PROJECTS */}
      {relatedProjects.length > 0 && (
        <section className="bg-[#FFFFFF] border-t border-black/[0.08] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 space-y-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2">
                  // RELATED WORK
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
                  More systems in the journal
                </h2>
              </div>
              <Link
                href="/work"
                className="text-xs font-mono uppercase tracking-[0.14em] text-[#1a1a1a] hover:opacity-70 transition-opacity"
              >
                ALL PROJECTS ↗
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/work/${rel.slug}`}
                  className="group rounded-[22px] border border-black/[0.08] hover:border-[#1a1a1a]/30 bg-[#eef0f2]/65 hover:bg-[#eef0f2] p-6 flex flex-col justify-between gap-6 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-neutral-500 font-semibold">
                        {rel.indexCode}
                      </span>
                      <StatusBadge status={rel.status} />
                    </div>
                    <h3 className="text-xl font-bold text-[#1a1a1a] tracking-tight">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-neutral-600 line-clamp-2">
                      {rel.summary}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-[#1a1a1a] group-hover:translate-x-0.5 transition-transform">
                    <span>OPEN CASE STUDY</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. NEXT PROJECT + START PROJECT CTA */}
      <section className="bg-[#eef0f2] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="bg-[#1a1a1a] text-white rounded-[28px] p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center shadow-[0_25px_60px_rgba(0,0,0,0.1)]">
            {nextProject && (
              <div className="lg:col-span-6 space-y-4 pb-8 lg:pb-0 border-b lg:border-b-0 lg:border-r border-white/12 lg:pr-12">
                <div className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-400">
                  // NEXT PROJECT
                </div>
                <Link
                  href={`/work/${nextProject.slug}`}
                  className="group block space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] group-hover:text-neutral-300 transition-colors">
                      {nextProject.title}
                    </h2>
                    <ArrowRight className="w-6 h-6 text-white transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="text-sm sm:text-base text-neutral-400 max-w-md">
                    {nextProject.summary}
                  </p>
                </Link>
              </div>
            )}

            <div className="lg:col-span-6 lg:pl-4 space-y-5">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-400">
                // START A SIMILAR PROJECT
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
                Have a workflow or platform challenge to solve?
              </h3>
              <p className="text-sm sm:text-base text-neutral-300 max-w-lg">
                Share what your operations team is trying to accomplish and
                we&apos;ll scope the right architecture with you.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 bg-white hover:bg-[#eef0f2] text-[#1a1a1a] rounded-2xl p-1.5 pr-6 shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-[12px] bg-[#1a1a1a] flex items-center justify-center text-white">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <span className="text-[14.5px] font-semibold tracking-tight">
                    Start a Project
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.alt}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-[#1a1a1a]/90 p-4 sm:p-10 flex items-center justify-center"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close enlarged visual"
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white text-[#1a1a1a] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-[16/10] rounded-[20px] overflow-hidden bg-white"
            >
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
