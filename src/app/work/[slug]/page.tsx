import { notFound } from "next/navigation";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import MarkdownCaseStudy from "@/components/case-studies/markdown-case-study";
import {
  getAllCaseStudies,
  getCaseStudy,
  canonicalPathForSlug,
  getPublicImageSize,
  getListedNavigation,
} from "@/lib/case-studies";

export function generateStaticParams() {
  // "decritiq", "finaity" and "afif" have their own bespoke project pages at
  // /work/decritiq, /work/finaity and /work/afif (the static routes win), so
  // they must be excluded here to avoid a conflicting /work/[slug] entry at
  // build time.
  return getAllCaseStudies()
    .filter(
      (c) =>
        c.slug !== "decritiq" &&
        c.slug !== "citydal-logo" &&
        c.slug !== "finaity" &&
        c.slug !== "afif",
    )
    .map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  const canonical = canonicalPathForSlug(slug);
  const coverSize = cs.cover ? getPublicImageSize(cs.cover) : null;
  const images = cs.cover ? [{ url: cs.cover, alt: cs.title, ...coverSize }] : undefined;
  return {
    title: cs.title,
    description: cs.summary,
    robots: cs.draft ? { index: false, follow: false } : undefined,
    // This markdown study is also served at /case-studies/<slug>; point search
    // engines at the single canonical URL.
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: cs.title,
      description: cs.summary,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: cs.title,
      description: cs.summary,
      images,
    },
  };
}

export default async function CaseStudyPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  // The CityDal logo case study is a hidden draft — it lives only under /case-studies.
  if (slug === "citydal-logo") notFound();
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  // Prev/next cycle only through the studies listed on the Case Studies page.
  const { prev, next } = getListedNavigation(slug);

  return (
    <>
      <Nav />
      <main className="pt-[72px]">
        <MarkdownCaseStudy
          cs={cs}
          prev={prev}
          next={next}
          basePath="/work"
          backLabel="Back to Work"
        />
      </main>
      <Footer />
    </>
  );
}
