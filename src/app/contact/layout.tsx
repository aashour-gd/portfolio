import type { Metadata } from "next";

const DESCRIPTION =
  "Open to Senior & Lead Product Designer roles · Remote (Europe, Gulf) · Saudi Arabia & Gulf · Egypt · Available immediately. Response within 24 hours.";

export const metadata: Metadata = {
  title: "Contact",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Contact — Ahmed Ashour",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — Ahmed Ashour",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
