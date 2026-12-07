import type { Metadata } from "next";
import { AdminEnquiryDesk } from "@/components/admin/AdminEnquiryDesk";
import { StudioFooter } from "@/components/navigation/StudioFooter";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/server/adminAuth";
import { getProjectIntakeRepository } from "@/lib/server/repository";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Enquiry Admin — Aethel",
  description: "Internal engineering enquiry triage and project intake management console.",
  path: "/admin",
  noIndex: true,
});

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const authenticated = await isAdminAuthenticated();
  const initialEnquiries = authenticated
    ? await getProjectIntakeRepository().listSubmissions()
    : [];

  return (
    <main
      id="main-content"
      className="w-full min-h-screen bg-[#eef0f2] text-[#1a1a1a] flex flex-col justify-between"
    >
      <div>
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-6 sm:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/[0.08]">
            <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
              // 00 ADMIN · ENQUIRY DESK
            </p>
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
              AETHELSOLUTIONS PRIVATE LIMITED
            </span>
          </div>

          <div className="pt-8">
            <h1 className="text-[36px] sm:text-[48px] lg:text-[56px] font-bold tracking-[-0.04em] leading-[1.03]">
              <span className="text-neutral-400 font-semibold">Enquiry </span>
              <span className="text-[#1a1a1a]">operations.</span>
            </h1>
          </div>
        </section>

        <AdminEnquiryDesk
          initialAuthenticated={authenticated}
          initialConfigured={configured}
          initialEnquiries={initialEnquiries}
        />
      </div>

      <StudioFooter />
    </main>
  );
}
