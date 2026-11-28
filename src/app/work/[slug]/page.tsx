import { notFound } from "next/navigation";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import MarkdownCaseStudy from "@/components/case-studies/markdown-case-study";
import {
  getAllCaseStudies,
  getCaseStudy,
  canonicalPathForSlug,
  getPublicImageSize,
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

  const every = getAllCaseStudies();
  const all = every.filter((c) => !c.unlisted || c.slug === slug);
  const idx = all.findIndex((c) => c.slug === slug);
  // An explicit next: chain (e.g. a hub series) wins over file order, even through unlisted pages.
  const prev = every.find((c) => c.next === slug) ?? all[idx - 1];
  const next = every.find((c) => c.slug === cs.next) ?? all[(idx + 1) % all.length];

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
