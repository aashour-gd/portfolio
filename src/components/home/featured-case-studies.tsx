"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
};

const CASE_STUDIES: CaseStudy[] = [
  {
    index: "01",
    slug: "design-system-two-products",
    title: "A Design System for Two Products",
    category: "Design Systems · Front-end",
    hook: "One token set, two products — consistent without being frozen.",
    summary:
      "44 shared components, 75 theme tokens per mode, and per-product branding derived from a single token set — the written conventions that keep two products consistent.",
    tags: ["Design Systems", "Design Tokens", "Theming"],
    accent: "#6366F1",
    panelBg: "#12142B",
    imageSrc: "/images/nexa-design-system-cover.png",
    href: "/case-studies/design-system-two-products",
    stats: [
      { value: "44", label: "Components" },
      { value: "75", label: "Tokens/mode" },
      { value: "2", label: "Products" },
    ],
  },
  {
    index: "02",
    slug: "retail-os",
    title: "Retail OS — Modular Retail Platform",
    category: "Product Strategy · UX Systems",
    hook: "A platform, not a Gomla-shaped app pretending to scale.",
    summary:
      "A four-sided omnichannel platform — customer, retailer, store, brand — sharing one design system — a self-initiated concept, modelled on a 78-year-old wholesaler and pressure-tested against a second retailer.",
    tags: ["Product Design", "UX Strategy", "Retail Media"],
    accent: "#F59E0B",
    panelBg: "#EDE4D5",
    imageSrc: "/images/retail-os-cover-v2.png",
    href: "/case-studies/retail-os",
    statsOnLight: true,
    stats: [
      { value: "4", label: "Surfaces" },
      { value: "2", label: "Retailers" },
      { value: "12", label: "Sprints" },
    ],
  },
  {
    index: "03",
    slug: "decritiq",
    title: "Decritiq: Design Critique Tool",
    category: "AI · Design Systems",
    hook: "Every finding pinned, measured, and tied to a rule.",
    summary:
      "A design critique tool where every finding is pinned, measured and tied to a rule. I tested it on injected defects and audited the product with my own design-system method.",
    tags: ["AI Tooling", "Design Systems", "Product Design"],
    accent: "#8B5CF6",
    panelBg: "#141229",
    imageSrc: "/images/decritiq-cover-v2.png",
    href: "/case-studies/decritiq",
    stats: [
      { value: "62", label: "Rules" },
      { value: "0", label: "False alarms" },
      { value: "45", label: "Icons matched" },
    ],
  },
  {
    index: "04",
    slug: "citydal-v2",
    title: "CityDal v2: Two Apps, One System",
    category: "Product Design · Mobile",
    hook: "I fixed the flows that stopped people, in both apps.",
    summary:
      "A redesign of my own 2023 CityDal apps as a live prototype: booking, chat, map and deals reworked for customers, and a Business app that matches it. Bilingual by design, in English and Arabic.",
    tags: ["Product Design", "Mobile", "Arabic / RTL"],
    accent: "#F0544F",
    panelBg: "#F7F4F0",
    imageSrc: "/assets/citydal-v2/citydal-v2-case-study-cover.png",
    href: "/case-studies/citydal-v2",
    statsOnLight: true,
    stats: [
      { value: "2", label: "Apps" },
      { value: "2", label: "Languages" },
      { value: "7", label: "v1 problems fixed" },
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
        borderColor: hovered ? `${cs.accent}66` : "#1E293B",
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
          opacity: hovered ? 1 : 0,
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
          </div>

          {/* Title */}
          <h3 className="font-display text-2xl lg:text-[1.75rem] font-bold text-white leading-snug">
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
                Read case study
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
            /* Cover image — fills the whole panel so a 16:9 cover sits edge-to-edge with no gaps */
            <div className="flex-1 relative" style={{ minHeight: "200px" }}>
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
  return (
    <section style={{ paddingTop: "80px", paddingBottom: "100px" }}>
      <div
        className="mx-auto"
        style={{ maxWidth: "1100px", paddingLeft: "28px", paddingRight: "28px" }}
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span
              className="block font-body text-xs font-semibold uppercase tracking-[0.2em] mb-3"
              style={{ color: "#3B82F6" }}
            >
              Selected work
            </span>
            <h2 className="font-display text-3xl lg:text-[2.6rem] font-bold text-white leading-snug">
              Case studies that show{" "}
              <span style={{ color: "#3B82F6" }}>how I think</span>,
              <br className="hidden sm:block" />{" "}
              not just what I made.
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 font-body text-sm font-medium shrink-0 group"
            style={{ color: "#94A3B8", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#94A3B8")}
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
            <CaseStudyCard key={cs.slug} cs={cs} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
