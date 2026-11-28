import type { Metadata } from "next";

const DESCRIPTION =
  "A collection of product design, branding, motion, and creative work across enterprise and consumer products.";

export const metadata: Metadata = {
  title: "Work",
  description: DESCRIPTION,
  alternates: { canonical: "/work" },
  openGraph: {
    url: "/work",
    title: "Work — Ahmed Ashour",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work — Ahmed Ashour",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
