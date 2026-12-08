export interface DivisionThemePalette {
  name: string;
  canvas: string;
  surface: string;
  accent: string;
  ink: string;
  muted: string;
}

export interface IndustryDivision {
  id: "it-consultancy" | "nutrition";
  number: string;
  name: string;
  shortName: string;
  status: string;
  route: string;
  secondaryHref: string;
  secondaryLabel: string;
  ctaLabel: string;
  headline: string;
  description: string;
  tags: string[];
  palette: DivisionThemePalette;
  previewIsDark: boolean;
}

export const INDUSTRY_DIVISIONS: IndustryDivision[] = [
  {
    id: "it-consultancy",
    number: "01",
    name: "IT & Consultancy Services",
    shortName: "IT & Consultancy",
    status: "Active Practice",
    route: "/it-consultancy",
    secondaryHref: "/work",
    secondaryLabel: "Case Studies",
    ctaLabel: "Open IT & Consultancy Site",
    headline: "Human vision. Autonomous execution.",
    description:
      "AI automation workflows, enterprise custom software, computer vision pipelines, and technical advisory engineered for real operations.",
    tags: ["AI Automation", "Custom Software", "Computer Vision", "ROI Simulator"],
    palette: {
      name: "Studio Monochrome",
      canvas: "#EEF0F2",
      surface: "#141414",
      accent: "#1A1A1A",
      ink: "#FFFFFF",
      muted: "#A3A3A3",
    },
    previewIsDark: true,
  },
  {
    id: "nutrition",
    number: "02",
    name: "Aethel Nutrition & Dietetics",
    shortName: "Nutrition & Dietetics",
    status: "Launching Soon",
    route: "/nutrition",
    secondaryHref: "/contact",
    secondaryLabel: "Join Early Access",
    ctaLabel: "Open Nutrition & Dietetics Site",
    headline: "Evidence-led nutrition. Built around life.",
    description:
      "Clinical dietetics, metabolic & gut health protocols, sports nutrition, and 1-on-1 guided care under a dedicated clinical wellness experience.",
    tags: ["Clinical Dietetics", "Metabolic Care", "Performance Fueling", "Pre-Launch"],
    palette: {
      name: "Botanical Clinical",
      canvas: "#F5F4EE",
      surface: "#E7EFE9",
      accent: "#163024",
      ink: "#163024",
      muted: "#495E52",
    },
    previewIsDark: false,
  },
];
