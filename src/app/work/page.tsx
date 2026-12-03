import type { Metadata } from "next";
import { WorkPageContent } from "@/components/work-page/WorkPageContent";
import { WorkStudioFooter } from "@/components/work-page/WorkStudioFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { constructMetadata, getBreadcrumbSchema, SITE_CONFIG } from "@/lib/seo";
import { getPublishedProjects } from "@/data/projects";

export const metadata: Metadata = constructMetadata({
  title: "Work & Case Studies — Systems Engineered | Aethelsolutions Private Limited",
  description:
    "Selected work, custom software systems, AI automation agents, computer vision R&D, and digital experiences engineered by Aethelsolutions Private Limited.",
  path: "/work",
  keywords: [
    "Aethel Solutions work",
    "custom software case studies",
    "AI automation systems",
    "computer vision engineering",
    "business systems ERP",
  ],
});

export default function WorkPage() {
  const projects = getPublishedProjects();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Work", url: "/work" },
  ]);
  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Aethelsolutions Private Limited — Selected Work & Case Studies",
    url: `${SITE_CONFIG.url}/work`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: project.title,
        url: `${SITE_CONFIG.url}/work/${project.slug}`,
      })),
    },
  };

  return (
    <main id="main-content" className="relative min-h-screen bg-[#eef0f2] text-[#1a1a1a]">
      <JsonLd data={[breadcrumbSchema, portfolioSchema]} />
      <WorkPageContent />
      <WorkStudioFooter />
    </main>
  );
}
