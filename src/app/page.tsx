import type { Metadata } from "next";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import Hero from "@/components/home/hero";
import FeaturedCaseStudies from "@/components/home/featured-case-studies";
import AboutPreview from "@/components/home/about-preview";
import Skills from "@/components/home/skills";
import MarketplacePreview from "@/components/home/marketplace-preview";
import ContactCta from "@/components/home/contact-cta";

const HOME_DESCRIPTION =
  "I turn complex problems into products people love to use. Senior Product Designer with 10+ years of experience combining product strategy, UX thinking, design systems, and AI-powered workflows to build meaningful, scalable digital experiences.";

export const metadata: Metadata = {
  title: { absolute: "Ahmed Ashour — Senior Product Designer" },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Ahmed Ashour — Senior Product Designer",
    description: HOME_DESCRIPTION,
  },
};

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FeaturedCaseStudies />
        <AboutPreview />
        <Skills />
        <MarketplacePreview />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
