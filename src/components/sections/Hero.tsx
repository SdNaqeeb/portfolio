"use client";

import dynamic from "next/dynamic";
import { m, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { site, socials } from "@/lib/site";
import { useReducedMotion, useWebGL } from "@/lib/useReducedMotion";
import SplitText from "@/components/motion/SplitText";

/** three.js is heavy — it only downloads after the page is interactive. */
const LaptopScene = dynamic(() => import("@/components/three/LaptopScene"), {
  ssr: false,
});

/**
 * Pinned for two extra screens of scroll. While pinned, the laptop opens,
 * turns to face you, and the camera flies into its display — which is the
 * first project window, so the Showcase section picks up exactly there.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref);
  const webgl = useWebGL();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 0.25], [0, -90]);
  const scale = useTransform(scrollYProgress, [0, 0.25], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const pointerEvents = useTransform(opacity, (v) => (v < 0.2 ? "none" : "auto"));
  const captionOpacity = useTransform(scrollYProgress, [0.28, 0.4, 0.58, 0.68], [0, 1, 1, 0]);
  const captionY = useTransform(scrollYProgress, [0.28, 0.68], [30, -30]);

  const show3d = webgl && !reduced;

  return (
    <section
      ref={ref}
      id="top"
      className={`relative ${reduced ? "h-screen" : "h-[300vh]"}`}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {show3d && (
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <LaptopScene progress={scrollYProgress} active={inView} />
          </div>
        )}

        <m.div
          style={{ y, scale, opacity, pointerEvents }}
          className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-6 pt-24 pb-10 lg:px-12"
        >
          <div className="max-w-4xl">
            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-[min(2rem,3vh)] inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-4 pl-2.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-white/60 uppercase">
                Available for work
              </span>
            </m.div>

            <p className="eyebrow mb-[min(1.5rem,2.5vh)]">
              {site.role} · {site.location}
            </p>

            <h1 className="display text-[clamp(2.75rem,min(10.5vw,15vh),9rem)]">
              <SplitText text="SYED" className="block" delay={0.1} />
              <SplitText text="NAQEEB" className="block text-white/25" delay={0.18} />
            </h1>

            <div className="mt-[min(2rem,3vh)] max-w-2xl">
              <h2 className="font-display text-[clamp(1.2rem,min(3.2vw,4.4vh),2.35rem)] leading-[1.15] font-semibold tracking-[-0.03em]">
                <SplitText text="Building" delay={0.42} />{" "}
                <SplitText text="AI-native" className="text-gradient" delay={0.5} />{" "}
                <SplitText text="web & mobile products." delay={0.58} />
              </h2>

              <m.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="mt-[min(1.5rem,2.5vh)] max-w-xl text-[15px] leading-relaxed text-muted sm:text-base [@media(max-height:720px)]:hidden"
              >
                Front-end engineer shipping production React, Next.js and React
                Native — from real-time WebSocket features and RAG pipelines to
                apps live on the Google Play Store.
              </m.p>
            </div>

            <m.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="mt-[min(2.5rem,4vh)] flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.02]"
              >
                <span
                  className="absolute inset-0 -translate-x-full transition-transform duration-500 group-hover:translate-x-0"
                  style={{ background: "linear-gradient(100deg,#FFB15C,#FF6B2C)" }}
                />
                <span className="relative">View selected work</span>
                <ArrowDownRight
                  size={16}
                  className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-6 py-3.5 text-sm font-medium text-white/80 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.04] hover:text-white"
              >
                <FileText size={16} />
                Résumé
              </a>

              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-3 py-3.5 text-sm text-white/45 transition-colors hover:text-white"
              >
                GitHub
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </m.div>
          </div>
        </m.div>

        {/* Mid-flight caption while the lid is opening */}
        {show3d && (
          <m.div
            aria-hidden
            style={{ opacity: captionOpacity, y: captionY }}
            className="pointer-events-none absolute inset-x-0 bottom-[7%] z-10 px-6 text-center"
          >
            <p className="eyebrow mb-3">01 — Selected work</p>
            <p className="display text-[clamp(1.9rem,5vw,3.75rem)]">
              Everything I&apos;ve shipped
              <br />
              <span className="text-gradient">lives in here.</span>
            </p>
          </m.div>
        )}

        <m.div
          style={{ opacity }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block [@media(max-height:820px)]:hidden"
        >
          <div className="flex flex-col items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.3em] text-white/25 uppercase">
              Scroll
            </span>
            <div className="h-12 w-px overflow-hidden bg-white/10">
              <m.div
                className="h-4 w-full bg-white/60"
                animate={{ y: [-16, 48] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
