"use client";

import React from "react";
import { getFeaturedProjects, getPublishedProjects } from "@/data/projects";
import { WorkEditorialHero } from "./WorkEditorialHero";
import { FeaturedWorkShowcase } from "./FeaturedWorkShowcase";
import { WorkProjectIndex } from "./WorkProjectIndex";
import { EngineeringApproachSection } from "./EngineeringApproachSection";
import { WorkEnquiryCTA } from "./WorkEnquiryCTA";

export function WorkPageContent() {
  const featuredProjects = getFeaturedProjects();
  const allProjects = getPublishedProjects();

  return (
    <div className="w-full bg-[#eef0f2] text-[#1a1a1a]">
      {/* 1. Editorial hero introduction */}
      <WorkEditorialHero />

      {/* 2. Featured projects */}
      <FeaturedWorkShowcase projects={featuredProjects} />

      {/* 3 & 4. Complete project index + interactive category filters */}
      <WorkProjectIndex projects={allProjects} />

      {/* 5. Our engineering approach */}
      <EngineeringApproachSection />

      {/* 6. Final project enquiry CTA */}
      <WorkEnquiryCTA />
    </div>
  );
}
