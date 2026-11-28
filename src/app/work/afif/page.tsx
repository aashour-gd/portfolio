import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import Tag from "@/components/ui/tag";
import ImageLightbox from "@/components/case-studies/image-lightbox";
import { getPublicImageSize } from "@/lib/case-studies";

const SUMMARY =
  "End-to-end UX/UI design for a child safety app that lets parents monitor their children's online activity, location, and device health in real time.";
const HERO_IMG = "/images/afif-cover.png";

export const metadata: Metadata = {
  title: "AFIF — Protecting Innocence",
  description: SUMMARY,
  alternates: { canonical: "/work/afif" },
  openGraph: {
    title: "AFIF — Protecting Innocence",
    description: SUMMARY,
    images: [HERO_IMG],
  },
  twitter: {
    card: "summary_large_image",
    title: "AFIF — Protecting Innocence",
    description: SUMMARY,
    images: [HERO_IMG],
  },
};

const TAGS = ["Mobile Design", "UX Research", "Product Design", "Child Safety"];

const FACTS: [string, string][] = [
  ["What", "A parental monitoring app for Egyptian families"],
  ["Role", "End-to-end UX/UI: logo, brand identity and high-fidelity UI"],
  ["Year", "2023"],
  ["Market", "Egypt"],
];

const INTRO =
  "AFIF is a parental monitoring app built for Egyptian families navigating the risks of children's internet use. The name and mission are direct: protecting innocence. Parents can monitor multiple children from a single dashboard — tracking location, battery level, screenshots, and receiving real-time warnings when something needs attention.";

const USERS: [string, string][] = [
  [
    "Parents / supervisors",
    "need a clear, scannable dashboard to monitor multiple children at once, act on warnings quickly, and configure supervision settings without friction.",
  ],
  [
    "Children",
    "see a minimal app that shows their supervision status and lets them respond to requests; the experience should feel safe and non-threatening.",
  ],
];

const LOGO =
  "The logomark is a stylized “A” with a flowing leaf or wing shape cutting through it — a visual balance between protection and freedom. Rendered in a green gradient, it signals safety, growth, and calm. The icon works across both light and dark backgrounds, and scales cleanly from app icon size down to small UI contexts.";

const DASHBOARD =
  "The supervisees screen is the heart of the app for parents. It surfaces the most critical signals at a glance — battery level, location status (within range / out of range), and screenshot count — for each child in the list. Color coding immediately draws the eye to anything that needs attention: a red battery or an “out of range” flag reads as urgent without requiring the parent to dig into a detail view.";

function Figure({
  src,
  alt,
  caption,
  priority,
  sizes = "(min-width: 896px) 848px, calc(100vw - 3rem)",
}: {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const size = getPublicImageSize(src);
  return (
    <figure className="m-0">
      {size ? (
        <Image
          src={src}
          alt={alt}
          width={size.width}
          height={size.height}
          sizes={sizes}
          priority={priority}
          data-full={src}
          className="w-full h-auto rounded-xl border border-white/[0.06]"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" className="w-full h-auto rounded-xl border border-white/[0.06]" />
      )}
      {caption && <figcaption className="mt-3 font-body text-sm text-dim">{caption}</figcaption>}
    </figure>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mt-20 mb-8 pt-10 border-t border-white/[0.06]">
      <span className="block font-body text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3">{label}</span>
      <h2 className="font-display text-3xl lg:text-4xl font-semibold text-primary leading-snug">{title}</h2>
    </div>
  );
}

const btnPrimary =
  "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-body text-sm font-semibold text-white shadow-lg shadow-accent/30 hover:bg-accent/90 transition-colors";

export default function AfifProjectPage() {
  return (
    <>
      <Nav />
      <main className="pt-[72px]">
        <ImageLightbox>
          {/* Hero */}
          <section className="relative overflow-hidden border-b border-white/[0.06] bg-surface">
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <div className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[120px]" />
            </div>
            <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 lg:py-24">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 font-body text-sm text-muted hover:text-primary transition-colors mb-10"
              >
                <ArrowLeft size={16} /> Back to Work
              </Link>

              <div className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-10 lg:gap-14 items-center">
                <div>
                  <h1 className="font-display text-4xl lg:text-6xl font-bold text-primary leading-tight mb-2">
                    AFIF
                  </h1>
                  <p className="font-display text-xl lg:text-2xl text-accent-light mb-6">Protecting innocence.</p>
                  <p className="font-body text-lg text-muted leading-relaxed mb-8">{SUMMARY}</p>
                  <div className="flex flex-wrap items-center gap-3 mb-8">
                    <Link href="/case-studies/afif" className={btnPrimary}>
                      Read the case study <ArrowRight size={16} />
                    </Link>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {TAGS.map((t) => (
                      <Tag key={t} variant="accent">
                        {t}
                      </Tag>
                    ))}
                  </div>
                </div>

                <div>
                  <Figure
                    src={HERO_IMG}
                    alt="AFIF — the child safety app cover"
                    priority
                    sizes="(min-width: 1024px) 560px, calc(100vw - 3rem)"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Body */}
          <div className="max-w-4xl mx-auto px-6 pb-24">
            {/* Facts — plain two-column list, no header row */}
            <dl className="mt-12 rounded-xl border border-white/[0.08] overflow-hidden">
              {FACTS.map(([k, v], i) => (
                <div
                  key={k}
                  className={`grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-4 px-4 py-3 font-body text-sm ${
                    i < FACTS.length - 1 ? "border-b border-white/[0.06]" : ""
                  }`}
                >
                  <dt className="font-semibold text-primary">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>

            {/* Overview */}
            <SectionHeading label="Overview" title="A child safety app, built with care" />
            <p className="font-body text-base text-muted leading-[1.8]">{INTRO}</p>

            {/* Understanding the users */}
            <SectionHeading label="Users" title="Understanding the users" />
            <ul className="flex flex-col gap-3 mb-8">
              {USERS.map(([lead, rest]) => (
                <li key={lead} className="flex gap-3 font-body text-base text-muted leading-[1.7]">
                  <span className="text-accent mt-[3px] shrink-0">—</span>
                  <span>
                    <strong className="font-semibold text-primary">{lead}</strong> {rest}
                  </span>
                </li>
              ))}
            </ul>
            <Figure src="/assets/AFIF/1.png" alt="App overview and splash screens" />

            {/* The logo */}
            <SectionHeading label="Brand" title="The logo" />
            <p className="font-body text-base text-muted leading-[1.8] mb-5">{LOGO}</p>
            <p className="font-body text-base text-muted leading-[1.8] mb-8">
              Brand values embedded in the mark:{" "}
              <strong className="font-semibold text-primary">Monitor · Privacy · Guidance · Safety</strong>
            </p>
            <Figure src="/assets/AFIF/4.png" alt="Logo creation and app icon variants" />

            {/* The parent dashboard */}
            <SectionHeading label="Product" title="The parent dashboard" />
            <p className="font-body text-base text-muted leading-[1.8] mb-8">{DASHBOARD}</p>
            <Figure src="/assets/AFIF/2.png" alt="Supervisees dashboard" />

            {/* Read the case study */}
            <div className="mt-16 pt-10 border-t border-white/[0.06]">
              <p className="font-body text-base text-muted leading-[1.8] mb-6">
                The full project — the users, the logo and brand, the dashboard, the notification design and every
                screen — is in the case study.
              </p>
              <Link href="/case-studies/afif" className={btnPrimary}>
                Read the full case study <ArrowRight size={16} />
              </Link>
            </div>

            <p className="mt-16 pt-10 border-t border-white/[0.06] font-body text-sm text-dim italic">
              Ahmed Ashour is a Senior Product Designer with 10+ years across SaaS, mobile and e-commerce.
            </p>
          </div>
        </ImageLightbox>
      </main>
      <Footer />
    </>
  );
}
