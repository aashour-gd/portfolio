import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const SITE_DESCRIPTION =
  "Senior Product Designer specializing in product design, design systems, and enterprise UX. Turning complex problems into elegant, usable experiences.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aashour.com"),
  title: {
    default: "Ahmed Ashour — Senior Product Designer",
    template: "%s — Ahmed Ashour",
  },
  description: SITE_DESCRIPTION,
  keywords: ["product design", "UX design", "design systems", "UI design", "portfolio"],
  openGraph: {
    type: "website",
    siteName: "Ahmed Ashour",
    locale: "en_US",
    url: "/",
    title: "Ahmed Ashour — Senior Product Designer",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Ashour — Senior Product Designer",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
