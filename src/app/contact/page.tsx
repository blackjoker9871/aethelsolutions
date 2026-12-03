import type { Metadata } from "next";
import { CmdEnquiryTerminal } from "@/components/contact-page/CmdEnquiryTerminal";
import { StudioFooter } from "@/components/navigation/StudioFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { constructMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Start a Project — Aethel",
  description:
    "Tell Aethel about your business problem, workflow or system idea through our interactive project intake terminal.",
  path: "/contact",
  keywords: [
    "start a project",
    "hire AI engineers",
    "custom software development inquiry",
    "automation consulting",
    "Aethel contact",
  ],
});

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Start a Project", url: "/contact" },
  ]);

  return (
    <main id="main-content" className="w-full min-h-screen bg-[#eef0f2] text-[#1a1a1a] flex flex-col justify-between">
      <JsonLd data={breadcrumbSchema} />

      <div>
        <section className="max-w-5xl mx-auto px-6 sm:px-10 pt-10 sm:pt-14 pb-8 sm:pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/[0.08]">
            <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              // 00 PROJECT INTAKE · CMD
            </p>
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
              AETHELSOLUTIONS PRIVATE LIMITED
            </span>
          </div>

          <div className="pt-8 sm:pt-10">
            <h1 className="text-[38px] sm:text-[54px] lg:text-[64px] font-bold tracking-[-0.04em] leading-[1.03]">
              <span className="text-neutral-400 font-semibold">Initialize your </span>
              <span className="text-[#1a1a1a]">next system.</span>
            </h1>
            <p className="mt-4 text-[15px] sm:text-[17px] text-neutral-600 max-w-xl leading-relaxed">
              Configure your requirements via command flags below and dispatch directly to our engineering desk.
            </p>
          </div>
        </section>

        <CmdEnquiryTerminal />
      </div>

      <StudioFooter />
    </main>
  );
}
