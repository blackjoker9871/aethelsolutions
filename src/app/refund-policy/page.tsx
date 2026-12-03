import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { REFUND_POLICY_SECTIONS } from "@/components/legal/legalContent";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Return, Refund & Cancellation Policy | Aethel",
  description:
    "Return, refund, and cancellation framework governing custom software development, AI systems engineering, and consulting services by AETHELSOLUTIONS PRIVATE LIMITED.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Return & Refund Policy"
      subtitle="Return, refund, and cancellation framework governing custom software development, AI systems engineering, and consulting services by AETHELSOLUTIONS PRIVATE LIMITED."
      lastUpdated="OCTOBER 2024"
      sections={REFUND_POLICY_SECTIONS}
      currentPath="/refund-policy"
    />
  );
}
