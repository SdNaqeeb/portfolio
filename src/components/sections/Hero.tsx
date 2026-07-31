"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { site, socials } from "@/lib/site";
import { TECH, TECH_ORDER } from "@/components/TechIcons";
import SplitText from "@/components/motion/SplitText";

/** Tech logos arranged on two counter-rotating rings behind the name. */
function OrbitRing({
  radius,
  keys,
  duration,
  reverse,
  size,
}: {
  radius: number;
  keys: typeof TECH_ORDER;
  duration: number;
  reverse?: boolean;
  size: number;
}) {
  return (
    <div
      className={`absolute inset-0 ${reverse ? "orbit-counter" : "orbit"}`}
      style={{ ["--orbit-duration" as string]: `${duration}s` }}
    >
      {keys.map((key, i) => {
        const angle = (i / keys.length) * 360;
        const { Icon, label } = TECH[key];
        return (
          <div
            key={key}
            className="absolute top-1/2 left-1/2"
            style={{
              transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`,
            }}
          >
            <div
              className={`${reverse ? "orbit" : "orbit-counter"} grid place-items-center rounded-2xl border border-white/[0.07] bg-white/[0.025] text-white/45 backdrop-blur-sm`}
              style={{
                ["--orbit-duration" as string]: `${duration}s`,
                width: size,
                height: size,
                marginLeft: -size / 2,
                marginTop: -size / 2,
              }}
              title={label}
            >
              <Icon width={size * 0.46} height={size * 0.46} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const orbitScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const orbitOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const inner = TECH_ORDER.slice(0, 6);
  const outer = TECH_ORDER.slice(6);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pt-28 pb-20 lg:px-12"
    >
      {/* Orbiting tech rings, centred on the headline block */}
      <m.div
        aria-hidden
        style={{ scale: orbitScale, opacity: orbitOpacity }}
        className="pointer-events-none absolute top-1/2 left-1/2 hidden h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 lg:block xl:h-[840px] xl:w-[840px]"
      >
        <div className="absolute inset-[14%] rounded-full border border-white/[0.045]" />
        <div className="absolute inset-0 rounded-full border border-white/[0.03]" />
        <OrbitRing radius={244} keys={inner} duration={54} size={46} />
        <OrbitRing radius={392} keys={outer} duration={78} reverse size={40} />
      </m.div>

      <m.div
        style={{ y, scale, opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl"
      >
        {/* Availability pill */}
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-4 pl-2.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[11px] tracking-[0.16em] text-white/60 uppercase">
            Available for work
          </span>
        </m.div>

        <div className="max-w-4xl">
          <p className="eyebrow mb-6">
            {site.role} · {site.location}
          </p>

          <h1 className="display text-[clamp(3rem,10.5vw,9rem)]">
            <SplitText text="SYED" className="block" delay={0.1} />
            <SplitText
              text="NAQEEB"
              className="block text-white/25"
              delay={0.18}
            />
          </h1>

          <div className="mt-8 max-w-2xl">
            <h2 className="font-display text-[clamp(1.35rem,3.2vw,2.35rem)] leading-[1.15] font-semibold tracking-[-0.03em]">
              <SplitText text="Building" delay={0.42} />{" "}
              <SplitText text="AI-native" className="text-gradient" delay={0.5} />{" "}
              <SplitText text="web & mobile products." delay={0.58} />
            </h2>

            <m.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[15px] leading-relaxed text-muted sm:text-base"
            >
              Front-end engineer shipping production React, Next.js and React
              Native — from real-time WebSocket features and RAG pipelines to
              apps live on the Google Play Store.
            </m.p>
          </div>

          {/* CTAs */}
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.02]"
            >
              <span
                className="absolute inset-0 -translate-x-full transition-transform duration-500 group-hover:translate-x-0"
                style={{
                  background: "linear-gradient(100deg,#5EE7FF,#7C5CFF)",
                }}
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

      {/* Scroll hint */}
      <m.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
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
    </section>
  );
}
