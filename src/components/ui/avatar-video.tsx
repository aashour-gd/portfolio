"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Looping avatar clip. The source videos have a near-black background
 * (about #0a090c, the site is #09090b), so the edges are feathered with a
 * mask instead of cutting a hard rectangle.
 *
 * - Server render and first paint show the poster image only.
 * - The video is attached only on screens at least `minWidth` px wide and
 *   when the visitor has not asked for reduced motion.
 * - It plays only while on screen and pauses when scrolled away.
 */

const MASK =
  "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%), " +
  "linear-gradient(to bottom, transparent 0%, #000 8%, #000 96%, transparent 100%)";

// `lighten` lets the page background (and the hero glow) show through the
// video's near-black pixels. It only works while no ancestor creates its own
// stacking context (transform, filter, opacity < 1, z-index on a positioned
// element); if one is added later the feathered mask still hides the edges.
const maskStyle = {
  mixBlendMode: "lighten",
  WebkitMaskImage: MASK,
  maskImage: MASK,
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
} as const;

/**
 * Box for the side-by-side avatar in the landing sections (same 6:7 shape as
 * the hero's). It is 480px wide from `lg`, and steps down to 360px and 260px
 * so it can sit beside the text on narrower windows. Hidden below `sm`.
 * Pair it with `minWidth={640}`.
 */
export const AVATAR_BOX =
  "hidden sm:block aspect-[6/7] w-[260px] md:w-[360px] lg:w-[480px]";

type AvatarVideoProps = {
  src: string;
  poster: string;
  alt: string;
  className?: string;
  /** Smallest viewport width (px) at which the video is loaded. */
  minWidth?: number;
  /** Mirror the clip horizontally, e.g. so a gesture points the other way. */
  flip?: boolean;
};

export default function AvatarVideo({
  src,
  poster,
  alt,
  className = "",
  minWidth = 0,
  flip = false,
}: AvatarVideoProps) {
  // The element's own transform does not block its blend mode (an ancestor's would).
  const style = flip ? { ...maskStyle, transform: "scaleX(-1)" } : maskStyle;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia(`(min-width: ${minWidth}px)`);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanPlay(wide.matches && !calm.matches);
    update();
    wide.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, [minWidth]);

  useEffect(() => {
    const video = videoRef.current;
    if (!canPlay || !video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [canPlay]);

  if (!canPlay) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={poster}
        alt={alt}
        className={className}
        style={style}
        loading="lazy"
        draggable={false}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      className={className}
      style={style}
      muted
      loop
      autoPlay
      playsInline
      preload="auto"
      role="img"
      aria-label={alt}
    />
  );
}
