import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getNextProject,
  getProjectBySlug,
  getPublishedProjects,
  getRelatedProjects,
  PROJECT_STATUS_META,
} from "@/data/projects";
import { CaseStudyView } from "@/components/work-page/CaseStudyView";
import { WorkStudioFooter } from "@/components/work-page/WorkStudioFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { constructMetadata, getBreadcrumbSchema, SITE_CONFIG } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return constructMetadata({
      title: "Project Not Found | Aethelsolutions Private Limited",
      description: "Requested case study could not be found.",
      path: `/work/${slug}`,
      noIndex: true,
    });
  }

  const statusLabel = PROJECT_STATUS_META[project.status].label;

  return constructMetadata({
    title: `${project.title} (${statusLabel}) — Case Study | Aethelsolutions`,
    description: project.summary,
    path: `/work/${project.slug}`,
    image: project.coverImage,
    keywords: [
      project.title,
      project.industry,
      ...project.categories,
      ...project.technologies,
    ],
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project, 3);
  const nextProject = getNextProject(project.slug);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Work", url: "/work" },
    { name: project.title, url: `/work/${project.slug}` },
  ]);

  const caseSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${SITE_CONFIG.url}/work/${project.slug}`,
    creator: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
    },
    about: project.industry,
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#eef0f2] text-[#1a1a1a]">
      <JsonLd data={[breadcrumbSchema, caseSchema]} />
      <CaseStudyView
        project={project}
        relatedProjects={relatedProjects}
        nextProject={nextProject}
      />
      <WorkStudioFooter />
    </main>
  );
}
