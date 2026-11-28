import type { Metadata } from "next";

const DESCRIPTION =
  "Open to senior product design roles, design systems consultancy, and select freelance engagements. Response within 24 hours.";

export const metadata: Metadata = {
  title: "Contact",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Contact — Ahmed Ashour",
    description: DESCRIPTION,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
