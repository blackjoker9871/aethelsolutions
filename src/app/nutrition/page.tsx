import type { Metadata } from "next";
import { NutritionLaunchPage } from "@/components/nutrition/NutritionLaunchPage";
import { StudioFooter } from "@/components/navigation/StudioFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { constructMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Aethel Nutrition & Dietetics — Launching Soon | Aethel Hub",
  description:
    "Clinical nutrition therapy, personalized metabolic protocols, and guided dietetic care launching soon under Aethel Hub.",
  path: "/nutrition",
  keywords: [
    "Aethel Nutrition",
    "Aethel Nutrition and Dietetics",
    "clinical dietetics",
    "metabolic nutrition",
    "personalized diet plan",
  ],
});

export default function NutritionPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Aethel Hub", url: "/" },
    { name: "Aethel Nutrition & Dietetics", url: "/nutrition" },
  ]);

  return (
    <main id="main-content" className="w-full min-h-screen bg-[#f5f4ee] flex flex-col justify-between">
      <JsonLd data={breadcrumbSchema} />
      <NutritionLaunchPage />
      <StudioFooter theme="nutrition" />
    </main>
  );
}
