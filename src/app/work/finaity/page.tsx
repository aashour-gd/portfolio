import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import Nav from "@/components/layout/nav";
import Footer from "@/components/layout/footer";
import Tag from "@/components/ui/tag";
import ImageLightbox from "@/components/case-studies/image-lightbox";
import { getPublicImageSize } from "@/lib/case-studies";

const SUMMARY =
  "A personal-finance product where one number answers what can I spend today, and every line behind it can be checked. Product thinking, interface, design system and front end, built solo.";
const HERO_IMG = "/assets/finaity/finaity-cover-v2.webp";

export const metadata: Metadata = {
  title: "Finaity",
  description: SUMMARY,
  alternates: { canonical: "/work/finaity" },
  openGraph: { title: "Finaity", description: SUMMARY, images: [HERO_IMG] },
  twitter: { card: "summary_large_image", title: "Finaity", description: SUMMARY, images: [HERO_IMG] },
};

const TAGS = ["Fintech", "Product Design", "Design Systems", "Multi-currency"];

const FACTS: [string, string][] = [
  ["What", "A multi-currency personal-finance app that works out what you can safely spend today"],
  ["Status", "Self-initiated prototype. Your data stays on your device. No users yet"],
  ["Role", "Solo: product, design, design system and front end"],
  ["Built with", "Next.js, React, TypeScript, Tailwind and Radix, with on-device storage"],
];

const WIDE = "(min-width: 896px) 832px, calc(100vw - 3rem)";

const DOES: [string, string][] = [
  ["Safe to spend", "One figure for today and per day until your next income, with every line that built it. Tap it to see the sum."],
  ["Many accounts, many currencies", "Banks, wallets, cash and credit cards in one total, converted with rates you typed. A missing rate is flagged, never guessed."],
  ["Bills and commitments", "Subscriptions, bills, installments and expected income, with due dates, countdowns and a paid button that updates your balances."],
  ["Insights and plans", "Spending by category, budgets with warnings, month against last month, and plans for goals and yearly events."],
];

const DECISIONS: [string, string][] = [
  ["Plans sit beside Safe to spend, not inside it", "A plan is a choice, a bill is not. A steep savings plan turned the whole figure into a red shortfall even with money in hand, which hid the real answer to can I spend today. The main figure now takes off only what is owed. What your plans would ask for is shown on its own line."],
  ["Rates are typed first, fetched only when you press a button", "A reference rate is not the rate your bank gives you. So the app never swaps a rate you trust for one you did not choose. It fetches only on request, shows each suggestion beside yours, and you tick what to keep."],
  ["Your data lives on your device", "No accounts and no server, so it is private and works offline. The cost is real: clearing the browser or losing the device loses everything unless you backed up. So backup is built in, with reminders, and a restore that asks before replacing anything."],
];

const PROOF: string[] = [
  "Unit tests for the money rules, with scenarios worked out by hand first and compared to the code.",
  "Browser tests on a phone, a desktop and dark mode, with automated accessibility checks on every screen.",
  "A design-system audit against written rules: three token layers, a 4px grid, contrast computed for every colour pair, 44px touch targets, and right-to-left support in the layout.",
];

const NOT_PROVEN: string[] = [
  "Use on a real phone, and in Safari and Firefox.",
  "Screen readers, and a real Arabic translation.",
  "Real bank statement files, and long-term use with real balances.",
];

function Figure({ src, alt, caption, sizes = WIDE }: { src: string; alt: string; caption?: string; sizes?: string }) {
  const size = getPublicImageSize(src);
  return (
    <figure className="m-0">
      {size ? (
        <Image src={src} alt={alt} width={size.width} height={size.height} sizes={sizes} data-full={src} className="w-full h-auto rounded-xl border border-white/[0.06]" />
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

export default function FinaityProjectPage() {
  return (
    <>
      <Nav />
      <main className="pt-[72px]">
        <ImageLightbox>
          <section className="relative overflow-hidden border-b border-white/[0.06] bg-surface">
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <div className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-[120px]" />
            </div>
            <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 lg:py-24">
              <Link href="/work" className="inline-flex items-center gap-2 font-body text-sm text-muted hover:text-primary transition-colors mb-10">
                <ArrowLeft size={16} /> Back to Work
              </Link>
              <div className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-10 lg:gap-14 items-center">
                <div>
                  <h1 className="font-display text-4xl lg:text-6xl font-bold text-primary leading-tight mb-2">Finaity</h1>
                  <p className="font-display text-xl lg:text-2xl text-accent-light mb-6">A money app where every number can be checked.</p>
                  <p className="font-body text-lg text-muted leading-relaxed mb-8">
                    Most finance apps show a balance. A balance ignores the rent due on Thursday. Finaity answers the
                    question I actually ask each morning, what can I safely spend today, and shows the working behind it.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TAGS.map((t) => (
                      <Tag key={t} variant="accent">{t}</Tag>
                    ))}
                  </div>
                </div>
                <Figure src={HERO_IMG} alt="Finaity: the Overview on a laptop and a phone, with the Safe to spend figure" sizes="(min-width: 1024px) 560px, calc(100vw - 3rem)" />
              </div>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-6 pb-24">
            <dl className="mt-12 rounded-xl border border-white/[0.08] overflow-hidden">
              {FACTS.map(([k, v], i) => (
                <div key={k} className={`grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-4 px-4 py-3 font-body text-sm ${i < FACTS.length - 1 ? "border-b border-white/[0.06]" : ""}`}>
                  <dt className="font-semibold text-primary">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>

            <SectionHeading label="What it does" title="One question, answered with its working" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
              {DOES.map(([title, body]) => (
                <div key={title} className="rounded-xl border border-white/[0.08] p-6">
                  <h3 className="font-display text-lg text-primary mb-2">{title}</h3>
                  <p className="font-body text-sm text-muted leading-[1.75]">{body}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-6">
              <Figure src="/assets/finaity/overview-desktop-light.webp" alt="The Finaity Overview in light mode: four summary cards, Safe to spend with a timeline of bills, and a calendar" caption="The Overview in light mode, with the Safe to spend breakdown open. Sample data." />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Figure src="/assets/finaity/breakdown.webp" alt="The Safe to spend breakdown listing every line of the sum" caption="Every line behind the figure." sizes="(min-width: 896px) 400px, calc(100vw - 3rem)" />
                <Figure src="/assets/finaity/overview-phone-dark.webp" alt="The Finaity Overview on a phone, in dark mode" caption="The same screen on a phone, in dark mode." sizes="(min-width: 896px) 400px, calc(100vw - 3rem)" />
              </div>
            </div>

            <SectionHeading label="The details" title="Small things that carry the idea" />
            <p className="font-body text-base text-muted leading-[1.8] mb-8">
              The number explains itself where you read it. An info icon says how Safe to spend is worked out, and each bill
              on the timeline opens to show what it is, when it is due and what it costs.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Figure src="/assets/finaity/safe-to-spend-info.webp" alt="The Safe to spend explanation: what is added, what is taken off, and how the window to the next income is chosen" caption="The info icon explains the sum in plain words." sizes="(min-width: 896px) 400px, calc(100vw - 3rem)" />
              <Figure src="/assets/finaity/bill-tooltip.webp" alt="A bill on the timeline opened in dark mode, showing Electricity, its date and its amount" caption="Each bill on the timeline opens in place. Dark mode." sizes="(min-width: 896px) 400px, calc(100vw - 3rem)" />
            </div>

            <SectionHeading label="More screens" title="The rest of the product" />
            <div className="flex flex-col gap-6">
              <Figure src="/assets/finaity/commitments.webp" alt="Commitments: overdue, going out and coming in, with a needs-attention band and a countdown on every bill" caption="Commitments: what is overdue, what is due, and what is coming in." />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Figure src="/assets/finaity/insights.webp" alt="Insights: spending by category and month against last month" caption="Insights." sizes="(min-width: 896px) 400px, calc(100vw - 3rem)" />
                <Figure src="/assets/finaity/budgets.webp" alt="Budgets: a monthly limit per category with warnings" caption="Budgets, with warnings at 80% and over." sizes="(min-width: 896px) 400px, calc(100vw - 3rem)" />
                <Figure src="/assets/finaity/plans.webp" alt="Plans: goals and yearly events with progress" caption="Plans for goals and yearly events." sizes="(min-width: 896px) 400px, calc(100vw - 3rem)" />
                <Figure src="/assets/finaity/accounts.webp" alt="Accounts in several currencies with a total" caption="Accounts in several currencies, one total." sizes="(min-width: 896px) 400px, calc(100vw - 3rem)" />
              </div>
              <Figure src="/assets/finaity/transactions.webp" alt="Transactions: a paged table with category, account and amount" caption="Transactions, paged, with filters." />
            </div>

            <SectionHeading label="Decisions" title="Three choices that shaped it" />
            <ol className="flex flex-col gap-4 mb-8">
              {DECISIONS.map(([title, body], i) => (
                <li key={title} className="rounded-xl border border-white/[0.08] p-5 grid grid-cols-[32px_1fr] gap-3">
                  <span className="font-display text-xl text-accent">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg text-primary mb-1">{title}</h3>
                    <p className="font-body text-sm text-muted leading-[1.75]">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Figure src="/assets/finaity/decision-plans.webp" alt="A decision record card: plans are shown beside Safe to spend, not taken off it" caption="One of the written decision records. Each states what it costs." />

            <SectionHeading label="The system" title="Tokens, a grid and written rules" />
            <p className="font-body text-base text-muted leading-[1.8] mb-8">
              The interface is built on three token layers: raw values, then meaning, then components. Spacing sits on a 4px
              grid, every text and background pair has a computed contrast ratio, touch targets are at least 44px, and the layout
              uses start and end instead of left and right so right-to-left can follow. An audit against these rules is part of the work.
            </p>
            <Figure src="/assets/finaity/token-layers.webp" alt="The three token layers: primitives, semantic tokens and component tokens" caption="Three token layers." />

            <SectionHeading label="Process" title="How it was made" />
            <Figure src="/assets/finaity/process-strip.webp" alt="The six phases: Frame, Model, Decide, Build, Prove, Ship, each with the document that exists for it" caption="Each phase leaves a document, not just a screen." />

            <SectionHeading label="Proof" title="What is checked, and what is not" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-xl border border-white/[0.08] p-6">
                <span className="block font-body text-xs font-semibold uppercase tracking-[0.15em] text-accent mb-3">Checked</span>
                <ul className="flex flex-col gap-2 font-body text-sm text-muted leading-[1.75] list-disc pl-5">
                  {PROOF.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <div className="rounded-xl border border-white/[0.08] p-6">
                <span className="block font-body text-xs font-semibold uppercase tracking-[0.15em] text-accent mb-3">Not checked yet</span>
                <ul className="flex flex-col gap-2 font-body text-sm text-muted leading-[1.75] list-disc pl-5">
                  {NOT_PROVEN.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>

            <SectionHeading label="Case study" title="The thinking behind it" />
            <Link href="/case-studies/finaity" className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] px-5 py-4 transition-colors hover:border-white/20">
              <div>
                <span className="block font-body text-xs font-semibold uppercase tracking-[0.15em] text-dim">Case study</span>
                <span className="font-display text-lg text-primary">Finaity: a money app where every number can be checked</span>
              </div>
              <Tag variant="dim">Read</Tag>
            </Link>
          </div>
        </ImageLightbox>
      </main>
      <Footer />
    </>
  );
}
