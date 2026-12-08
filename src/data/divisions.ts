export interface IndustryDivision {
  id: "it-consultancy" | "nutrition";
  number: string;
  label: string;
  sublabel?: string;
  route: string;
}

export const INDUSTRY_DIVISIONS: IndustryDivision[] = [
  {
    id: "it-consultancy",
    number: "01",
    label: "IT & Consultancy Services",
    route: "/it-consultancy",
  },
  {
    id: "nutrition",
    number: "02",
    label: "Aethel Nutrition & Dietetics",
    sublabel: "Launching Soon",
    route: "/nutrition",
  },
];
