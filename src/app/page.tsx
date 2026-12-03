import type { Metadata } from "next";
import { SpartanHero } from "@/components/spartan/SpartanHero";
import { ArchitectureShowcase } from "@/components/spartan/ArchitectureShowcase";
import { CapabilitiesDirectory } from "@/components/spartan/CapabilitiesDirectory";
import { WhyAutomationSection } from "@/components/spartan/WhyAutomationSection";
import { TeamGridSection } from "@/components/shared/TeamGridSection";
import { RoiSimulatorSection } from "@/components/spartan/RoiSimulatorSection";
import { StudioFooter } from "@/components/navigation/StudioFooter";

export const metadata: Metadata = {
  title: "Aethelsolutions Private Limited // Scale Your Ideas. Build with AI.",
  description: "Deploy custom neural agents, LLMs, and automation in one seamless flow.",
};

export default function Home() {
  return (
    <main id="main-content" className="w-full min-h-screen bg-[#eef0f2] flex flex-col gap-12 sm:gap-16 lg:gap-20">
      {/* 1. Cinematic Content-Aware Video Hero */}
      <SpartanHero />

      {/* 2. Side-by-Side Video Showcase (Assembly Prototype) */}
      <ArchitectureShowcase />

      {/* 3. Full-Screen Humanoid Robot Categories Section */}
      <CapabilitiesDirectory />

      {/* 4. Why We Need Automation (Left Visual / Right Narrative) */}
      <WhyAutomationSection />

      {/* 5. Leadership & Engineering Core */}
      <TeamGridSection id="team" eyebrow="// LEADERSHIP & ENGINEERING" borderVariant="both" />

      {/* 6. Business Case ROI Simulator Widget */}
      <RoiSimulatorSection />

      {/* 7. Studio Footer */}
      <StudioFooter />
    </main>
  );
}
