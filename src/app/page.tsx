import type { Metadata } from "next";
import { AethelHubPage } from "@/components/hub/AethelHubPage";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Aethel Hub — Select Industry Site",
  description:
    "Choose an Aethel division: enter Aethel IT & Consultancy Services or explore the upcoming Aethel Nutrition & Dietetics site.",
  path: "/",
  keywords: [
    "Aethel Hub",
    "Aethelsolutions Private Limited",
    "IT consultancy services",
    "Aethel Nutrition and Dietetics",
  ],
});

export default function Home() {
  return (
    <main id="main-content" className="w-full min-h-screen">
      <AethelHubPage />
    </main>
  );
}
