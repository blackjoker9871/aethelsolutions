import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about-page/AboutPageContent";
import { WorkStudioFooter } from "@/components/work-page/WorkStudioFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { constructMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "About Aethel — Engineering the Next Order",
  description:
    "Learn why Aethel builds AI, software, and automation systems around the way businesses operate.",
  path: "/about",
  keywords: [
    "about Aethel Solutions",
    "AETHELSOLUTIONS PRIVATE LIMITED",
    "AI engineering team",
    "custom software development philosophy",
    "business systems architecture",
  ],
});

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ]);

  return (
    <main id="main-content" className="w-full min-h-screen bg-[#eef0f2] text-[#1a1a1a]">
      <JsonLd data={breadcrumbSchema} />
      <AboutPageContent />
      <WorkStudioFooter />
    </main>
  );
}
