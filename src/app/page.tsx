import type { Metadata } from "next";
import { AethelHubPage } from "@/components/hub/AethelHubPage";
import { StudioFooter } from "@/components/navigation/StudioFooter";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Aethel Hub — IT & Consultancy Services + Aethel Nutrition & Dietetics",
  description:
    "Aethelsolutions Private Limited central hub featuring Aethel IT & Consultancy Services and the upcoming Aethel Nutrition & Dietetics division.",
  path: "/",
  keywords: [
    "Aethel Hub",
    "Aethelsolutions Private Limited",
    "IT consultancy services",
    "Aethel Nutrition and Dietetics",
    "AI automation studio",
  ],
});

export default function Home() {
  return (
    <main id="main-content" className="w-full min-h-screen bg-[#eef0f2] flex flex-col justify-between">
      <AethelHubPage />
      <StudioFooter />
    </main>
  );
}
