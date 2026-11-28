import type { Metadata } from "next";

const DESCRIPTION =
  "Free and premium UI kits, Figma files, templates, and icon packs to accelerate your design workflow.";

export const metadata: Metadata = {
  title: "Marketplace",
  description: DESCRIPTION,
  alternates: { canonical: "/marketplace" },
  openGraph: {
    url: "/marketplace",
    title: "Marketplace — Ahmed Ashour",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketplace — Ahmed Ashour",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
