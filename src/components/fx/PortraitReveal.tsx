"use client";

import dynamic from "next/dynamic";
import { m, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useReducedMotion, useWebGL } from "@/lib/useReducedMotion";

const ParticlePortrait = dynamic(() => import("@/components/three/ParticlePortrait"), {
  ssr: false,
});

/**
 * As the photo scrolls into view, ~28,000 points of light spiral in from an
 * orbiting ring and settle into the portrait; the real card then fades in on top.
 */
export default function PortraitReveal({ src, children }: { src: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const inView = useInView(ref, { margin: "300px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.22"],
  });
  const cardOpacity = useTransform(scrollYProgress, [0.9, 1], [0, 1]);
  const fxOpacity = useTransform(scrollYProgress, [0.92, 1], [1, 0]);

  if (reduced || !webgl) return <div ref={ref}>{children}</div>;

  return (
    <div ref={ref} className="relative">
      <m.div style={{ opacity: cardOpacity }}>{children}</m.div>
      {/* -35% on every side = PORTRAIT_BLEED of 1.7 */}
      <m.div
        aria-hidden
        style={{ opacity: fxOpacity }}
        className="pointer-events-none absolute -inset-[35%] z-10"
      >
        <ParticlePortrait src={src} progress={scrollYProgress} active={inView} />
      </m.div>
    </div>
  );
}
