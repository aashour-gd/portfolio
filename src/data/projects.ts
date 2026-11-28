export type Project = {
  slug: string;
  title: string;
  category: "UI/UX Design" | "Graphic Design" | "Motion Design" | "Social Media" | "Others";
  year: string;
  description: string;
  tags: string[];
  featured: boolean;
  gradient: string;
  cover?: string;
  href: string;
  external?: boolean;
  hidden?: boolean;
};

export const projects: Project[] = [
  {
    slug: "intouch-retail-media-platform",
    title: "Intouch: Retail Media Platform",
    category: "UI/UX Design",
    year: "2020–2026",
    description: "Six years designing Intouch Live for retailers and Intouch Ads for advertisers: a retail media network live on three continents. From sole designer to Head of UX.",
    tags: ["Product Design", "Design Systems", "UX Leadership", "Retail Media"],
    featured: true,
    gradient: "from-slate-800/60 via-indigo-900/30 to-transparent",
    cover: "/images/nexa-cover.png",
    href: "/work/intouch-retail-media-platform",
  },
  {
    slug: "retail-os",
    title: "Retail OS — Modular Retail Platform",
    category: "UI/UX Design",
    year: "2026",
    description: "A four-sided omnichannel platform — customer, retailer, store, brand — sharing one design system — a self-initiated concept, modelled on a 78-year-old wholesaler and pressure-tested against a second retailer.",
    tags: ["Product Design", "UX Strategy", "Design Systems", "Retail Media"],
    featured: true,
    gradient: "from-amber-900/50 via-orange-900/30 to-transparent",
    cover: "/images/retail-os-cover-v2.png",
    href: "/case-studies/retail-os",
  },
  {
    slug: "decritiq",
    title: "Decritiq: Design Critique Tool",
    category: "UI/UX Design",
    year: "2026",
    description: "A design critique tool where every finding is pinned, measured and tied to a rule. I tested it on injected defects and audited the product with my own design-system method.",
    tags: ["Product Design", "Design Systems", "AI Tooling"],
    featured: true,
    gradient: "from-indigo-900/50 via-violet-900/30 to-transparent",
    cover: "/images/decritiq-cover-v2.png",
    href: "/work/decritiq",
  },
  {
    slug: "designguard",
    title: "DesignGuard — AI-Powered Design QA",
    category: "UI/UX Design",
    year: "2025",
    description: "An AI-powered CLI that audits Figma files against design-system rules — catching spacing, color, and typography inconsistencies before they reach the developer.",
    tags: ["AI", "Design QA", "Design Systems", "Developer Tools"],
    featured: true,
    hidden: true,
    gradient: "from-blue-900/50 via-indigo-900/30 to-transparent",
    cover: "/images/designguard.png",
    href: "/work/designguard",
  },
  {
    slug: "afif",
    title: "AFIF Mobile App",
    category: "UI/UX Design",
    year: "2023",
    description: "End-to-end UX/UI design for a child safety app — parental monitoring dashboard, dual user flows, logo, and brand identity.",
    tags: ["Mobile Design", "UX Research", "Prototyping"],
    featured: true,
    gradient: "from-teal-900/50 via-emerald-900/30 to-transparent",
    cover: "/images/afif-cover.png",
    href: "/work/afif",
  },
  {
    slug: "citydal-app",
    title: "CityDal: one city guide, two apps",
    category: "UI/UX Design",
    year: "2023–2026",
    description: "One city guide in two apps, designed in 2023, then redesigned in 2026 as a live prototype you can try. I designed the brand, both apps and the redesign.",
    tags: ["Brand Identity", "Product Design", "Mobile"],
    featured: true,
    gradient: "from-rose-900/50 via-pink-900/30 to-transparent",
    cover: "/assets/citydal/citydal-card-cover.png",
    href: "/work/citydal-app",
  },
  {
    slug: "finaity",
    title: "Finaity: a money app where every number can be checked",
    category: "UI/UX Design",
    year: "2026",
    description: "A multi-currency personal-finance product. One number answers what can I spend today, and every line behind it can be checked. Product, design system and front end, solo.",
    tags: ["Fintech", "Product Design", "Design Systems"],
    featured: true,
    gradient: "from-indigo-900/50 via-blue-900/30 to-transparent",
    cover: "/assets/finaity/finaity-card-cover-v3.png",
    href: "/work/finaity",
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured && !p.hidden).slice(0, 6);
}

export function getProjectsByCategory(category: Project["category"] | "All"): Project[] {
  const visible = projects.filter((p) => !p.hidden);
  if (category === "All") return visible;
  return visible.filter((p) => p.category === category);
}
