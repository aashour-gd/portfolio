"use client";

import { motion } from "motion/react";
import { Mail, ExternalLink } from "lucide-react";
import { profile, socials } from "@/data/content";
import AvatarVideo, { AVATAR_BOX } from "@/components/ui/avatar-video";

const ease = [0.25, 0.1, 0.25, 1] as const;

export default function ContactCta() {
  const linkedin = socials.find((s) => s.label === "LinkedIn");

  return (
    <section className="py-24 lg:py-28 border-t border-white/[0.06] relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-indigo-700/10 blur-[120px]" />
        <div className="absolute -bottom-20 right-0 w-[400px] h-[400px] rounded-full bg-indigo-700/10 blur-[100px]" />
      </div>

      {/* No z-index here: a stacking context would block the avatar video's blend mode */}
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-[260px_1fr] md:grid-cols-[360px_1fr] lg:grid-cols-[480px_1fr] items-center gap-6 lg:gap-6">
        {/* Waving clip beside the text, on its left; same height as the hero avatar from `lg` */}
        <div className={AVATAR_BOX} aria-hidden>
          <AvatarVideo
            src="/videos/Video-scene-1.mp4"
            poster="/videos/Video-scene-1-poster.webp"
            alt=""
            minWidth={640}
            className="h-full w-full select-none object-cover"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="text-center sm:text-left"
        >
          <span className="block font-body text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-6">
            06 — Contact
          </span>
          <h2 className="font-display text-5xl sm:text-6xl font-bold text-primary leading-[1.05] mb-6">
            Let&apos;s build something{" "}
            <span className="text-gradient">meaningful</span>{" "}
            together.
          </h2>
          <p className="font-body text-lg text-muted leading-relaxed mb-10 max-w-xl mx-auto sm:mx-0">
            Open to Senior &amp; Lead Product Designer roles · Remote (Europe, Gulf) · Saudi Arabia &amp; Gulf · Egypt · Available immediately. Let&apos;s talk.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-accent hover:bg-accent-light text-white font-medium font-body rounded-lg transition-colors duration-200 shadow-lg shadow-accent/25 cursor-pointer text-base"
            >
              <Mail size={18} /> Email Me
            </a>
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.04] text-primary font-medium font-body rounded-lg transition-colors duration-200 cursor-pointer text-base"
              >
                <ExternalLink size={18} /> LinkedIn
              </a>
            )}
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
