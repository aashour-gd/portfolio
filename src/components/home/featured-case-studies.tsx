"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AvatarVideo from "@/components/ui/avatar-video";

const ease = [0.22, 1, 0.36, 1] as const;

type Stat = { value: string; label: string };

type CaseStudy = {
  index: string;
  slug: string;
  title: string;
  category: string;
  hook: string;
  summary: string;
  tags: string[];
  accent: string;
  panelBg: string;
  imageSrc: string;
  href: string;
  stats?: Stat[];
  statsOnLight?: boolean;
  comingSoon?: boolean;
  /** Pill shown before the category, e.g. "Project". */
  badge?: string;
  /** Link text for the CTA. Defaults to "Read case study". */
  cta?: string;
  /** The flagship card: a resting accent border and a larger title. */
  prominent?: boolean;
};

const CASE_STUDIES: CaseStudy[] = [
  {
    index: "01",
    slug: "intouch-retail-media-platform",
    title: "Intouch: Retail Media Platform",
    category: "Retail Media Platform",
    badge: "Project",
    prominent: true,
    hook: "From sole designer to Head of UX.",
    summary:
      "As Head of UX, I took 3 core B2B products from 0→1, lifted retention on Intouch Live by 40%, and built a 44-component design system.",
    tags: ["Product Design", "Design Systems", "UX Leadership"],
    accent: "#3B82F6",
    panelBg: "#0E1A2F",
    imageSrc: "/images/intouch-cover-v.webp",
    href: "/work/intouch-retail-media-platform",
    cta: "View project",
    stats: [
      { value: "40%", label: "Retention lift" },
      { value: "3", label: "B2B products 0→1" },
      { value: "44", label: "Components" },
    ],
  },
  {
    index: "02",
    slug: "flexible-data-tables",
    title: "Flexible Data Tables for Enterprise Retail Media Operations",
    category: "Enterprise UX · Design Systems",
    hook: "One table, three teams, three different jobs.",
    summary:
      "Designing a table that adapts instead of multiplying.",
    tags: ["Product Design", "Enterprise UX", "Data Tables"],
    accent: "#0EA5E9",
    panelBg: "#0C1F2A",
    imageSrc: "/images/tables-cover-v.webp",
    href: "/case-studies/flexible-data-tables",
  },
  {
    index: "03",
    slug: "design-system-two-products",
    title: "A Design System for Two Products",
    category: "Design Systems · Front-end",
    hook: "One token set, two products — consistent without being frozen.",
    summary:
      "44 shared components, 75 theme tokens per mode, and per-product branding derived from a single token set — the written conventions that keep two products consistent.",
    tags: ["Design Systems", "Design Tokens", "Theming"],
    accent: "#6366F1",
    panelBg: "#12142B",
    imageSrc: "/images/design-system-cover-v.webp",
    href: "/case-studies/design-system-two-products",
    stats: [
      { value: "44", label: "Components" },
      { value: "75", label: "Tokens/mode" },
      { value: "2", label: "Products" },
    ],
  },
  {
    index: "04",
    slug: "decritiq",
    title: "Decritiq: Design Critique Tool",
    category: "AI · Design Systems",
    hook: "Every finding pinned, measured, and tied to a rule.",
    summary:
      "A design critique tool where every finding is pinned, measured and tied to a rule. I tested it on injected defects and audited the product with my own design-system method.",
    tags: ["AI Tooling", "Design Systems", "Product Design"],
    accent: "#8B5CF6",
    panelBg: "#141229",
    imageSrc: "/images/decritiq-cover-v.webp",
    href: "/case-studies/decritiq",
    stats: [
      { value: "62", label: "Rules" },
      { value: "0", label: "False alarms" },
      { value: "45", label: "Icons matched" },
    ],
  },
];

function CaseStudyCard({ cs, i }: { cs: CaseStudy; i: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: i * 0.1, ease }}
      onMouseEnter={() => !cs.comingSoon && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: hovered ? "#161F35" : "#111827",
        borderColor: hovered ? `${cs.accent}66` : cs.prominent ? `${cs.accent}55` : "#1E293B",
        opacity: cs.comingSoon ? 0.4 : 1,
        pointerEvents: cs.comingSoon ? "none" : "auto",
        transition: "background-color 0.3s ease, border-color 0.3s ease",
      }}
      className="relative rounded-2xl border overflow-hidden"
    >
      {/* Top accent gradient line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] z-10"
        style={{
          background: `linear-gradient(90deg, ${cs.accent}, transparent)`,
          opacity: hovered || cs.prominent ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Two-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr]">

        {/* Left — text content */}
        <div
          className="flex flex-col gap-4"
          style={{ padding: "36px 36px 36px 40px" }}
        >
          {/* Meta row */}
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-sm font-semibold tabular-nums"
              style={{ color: cs.accent }}
            >
              {cs.index}
            </span>
            <span className="block w-px h-3.5 shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.18)" }} />
            <span
              className="text-xs font-medium uppercase tracking-[0.12em]"
              style={{ color: "#64748B" }}
            >
              {cs.category}
            </span>
            {cs.badge && (
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.1em]"
                style={{
                  backgroundColor: `${cs.accent}22`,
                  color: cs.accent,
                  border: `1px solid ${cs.accent}55`,
                }}
              >
                {cs.badge}
              </span>
            )}
          </div>

          {/* Title */}
          <h3
            className={`font-display font-bold text-white leading-snug ${
              cs.prominent ? "text-2xl lg:text-[2.1rem]" : "text-2xl lg:text-[1.75rem]"
            }`}
          >
            {cs.title}
          </h3>

          {/* Hook */}
          <p
            className="text-[13px] italic leading-relaxed"
            style={{ color: cs.accent }}
          >
            {cs.hook}
          </p>

          {/* Summary */}
          <p
            className="text-[13px] leading-[1.7]"
            style={{ color: "#94A3B8" }}
          >
            {cs.summary}
          </p>

          {/* Bottom row — tags + CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-auto pt-2">
            <div className="flex flex-wrap gap-1.5">
              {cs.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md text-[11px] font-medium"
                  style={{
                    backgroundColor: "#0F172A",
                    border: "1px solid #1E293B",
                    color: "#94A3B8",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {cs.comingSoon ? (
              <span className="text-sm font-medium shrink-0" style={{ color: "#475569" }}>
                Coming soon
              </span>
            ) : (
              <Link
                href={cs.href}
                className="inline-flex items-center gap-1.5 text-sm font-medium shrink-0"
                style={{
                  color: hovered ? cs.accent : "#94A3B8",
                  transition: "color 0.2s ease",
                }}
              >
                {cs.cta ?? "Read case study"}
                <ArrowRight
                  size={14}
                  style={{
                    transform: hovered ? "translateX(3px)" : "translateX(0)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </Link>
            )}
          </div>
        </div>

        {/* Right — image panel */}
        <div
          className="relative flex flex-col overflow-hidden border-t lg:border-t-0 lg:border-l"
          style={{
            backgroundColor: cs.panelBg,
            borderColor: "#1E293B",
            minHeight: "280px",
          }}
        >
          {cs.comingSoon ? (
            /* Dashed circle placeholder for coming-soon */
            <div className="flex-1 flex items-center justify-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{
                  border: `2px dashed ${cs.accent}`,
                }}
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ color: cs.accent }}
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
            </div>
          ) : (
            /* Cover image — vertical 3:4 so the portrait covers show uncropped */
            <div className="relative w-full aspect-[3/4] max-w-[360px] mx-auto lg:max-w-none">
              <img
                src={cs.imageSrc}
                alt={cs.title}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </div>
          )}

          {/* Stats row */}
          {cs.stats && cs.stats.length > 0 && (
            <div
              className="flex items-center justify-around py-4 px-5"
              style={{ borderTop: `1px solid ${cs.statsOnLight ? "rgba(15,23,42,0.12)" : "#1E293B"}` }}
            >
              {cs.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="text-sm font-bold leading-none"
                    style={{ color: cs.statsOnLight ? "#1F2937" : "#FFFFFF" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-[10px] font-medium mt-1"
                    style={{ color: cs.statsOnLight ? "#8A7A5E" : "#64748B" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedCaseStudies() {
  const [active, setActive] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // The card crossing the middle of the viewport is the "active" one. It drives the
  // glow colour behind the pinned avatar and the counter under it.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.i));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const accent = CASE_STUDIES[active]?.accent ?? "#3B82F6";
  const total = String(CASE_STUDIES.length).padStart(2, "0");

  return (
    <section style={{ paddingTop: "80px", paddingBottom: "100px" }}>
      {/* Same container as the hero (max-w-7xl, px-6) */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Two columns: the avatar column is as tall as the whole list, and the avatar
            inside it is sticky, so it stays in view while the cards scroll past. */}
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] lg:grid-cols-[360px_1fr] xl:grid-cols-[480px_1fr] gap-6 md:gap-8 xl:gap-10">
          {/* Left: pinned avatar. Presenting clip, mirrored so his open hand points right, at the cards.
              No transform/filter/opacity on the wrappers (keeps the video blend working). */}
          <div className="hidden md:block" aria-hidden>
            <div
              className="sticky [--ah:303px] lg:[--ah:420px] xl:[--ah:560px]"
              style={{ top: "max(96px, calc(50vh - var(--ah) / 2))" }}
            >
              <div className="relative">
                {/* Glow takes the colour of the active card */}
                <div
                  className="absolute inset-x-[12%] top-[18%] h-[55%] rounded-full blur-[80px]"
                  style={{
                    backgroundColor: `${accent}40`,
                    transition: "background-color 0.6s ease",
                  }}
                />
                <div className="relative aspect-[6/7] w-[260px] lg:w-[360px] xl:w-[480px]">
                  <AvatarVideo
                    src="/videos/Video-scene-3.mp4"
                    poster="/videos/Video-scene-3-poster.webp"
                    alt=""
                    minWidth={768}
                    flip
                    className="h-full w-full select-none object-cover"
                  />
                </div>
              </div>

              {/* Progress: 02 / 04 plus one bar per card */}
              <div className="mt-4 flex items-center justify-center gap-3">
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {String(active + 1).padStart(2, "0")} / {total}
                </span>
                <div className="flex items-center gap-1.5">
                  {CASE_STUDIES.map((cs, i) => (
                    <span
                      key={cs.slug}
                      className="h-1 rounded-full"
                      style={{
                        width: i === active ? 24 : 6,
                        backgroundColor: i === active ? cs.accent : "#1E293B",
                        transition: "width 0.4s ease, background-color 0.4s ease",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: heading, then the cards scrolling up */}
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease }}
              className="mb-10"
            >
              <span
                className="block font-body text-xs font-semibold uppercase tracking-[0.2em] mb-3"
                style={{ color: "#3B82F6" }}
              >
                Selected work
              </span>
              <h2 className="font-display text-3xl lg:text-4xl xl:text-[2.9rem] font-bold text-white leading-[1.15] mb-8">
                Work that shows{" "}
                <span style={{ color: "#3B82F6" }}>how I think</span>,
                <br className="hidden sm:block" />{" "}
                not just what I made.
              </h2>
              <Link
                href="/case-studies"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/[0.12] hover:border-white/[0.28] hover:bg-white/[0.04] font-body text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200"
              >
                View all case studies
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </Link>
            </motion.div>

            {/* Cards */}
            <div className="flex flex-col gap-4">
              {CASE_STUDIES.map((cs, i) => (
                <div
                  key={cs.slug}
                  data-i={i}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                >
                  <CaseStudyCard cs={cs} i={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
