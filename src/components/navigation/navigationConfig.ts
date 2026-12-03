export interface NavItem {
  id: string;
  label: string;
  href: string;
  code: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "works", label: "Works", href: "/work", code: "01" },
  { id: "services", label: "Services", href: "/systems", code: "02" },
  { id: "insights", label: "Insights", href: "/industries", code: "03" },
  { id: "pricing", label: "Pricing", href: "/contact", code: "04" },
  { id: "company", label: "Company", href: "/about", code: "05" },
];

export const PRIMARY_CTA = {
  label: "Hire Team",
  href: "/contact",
};
