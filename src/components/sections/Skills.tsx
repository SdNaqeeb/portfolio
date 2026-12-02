"use client";

import {
  m,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { skillGroups } from "@/lib/site";
import { TECH, type TechKey } from "@/components/TechIcons";
import { clamp01, smooth } from "@/lib/genie";
import { useReducedMotion } from "@/lib/useReducedMotion";
import SectionHeading from "@/components/SectionHeading";

const COLORS = ["#FFB15C", "#FF6B2C", "#FF3D77", "#B48CFF", "#6FD3FF", "#5EEAD4"];
const N = skillGroups.length;

const groupIcon: Record<string, TechKey> = {
  Frontend: "react",
  "Backend & Integration": "node",
  Mobile: "reactnative",
  Database: "postgres",
  "AI & Design": "gemini",
  "Tools & Cloud": "git",
};

/** Scroll timeline: first the stack pulls apart, then you travel down through it. */
const EXPLODE_END = 0.18;
const WALK_END = 0.88;

const explodeOf = (p: number) => smooth(clamp01(p / EXPLODE_END));
/** Which layer is in focus (0…N-1). Holds on each layer, then glides to the next. */
function posOf(p: number) {
  const k = clamp01((p - EXPLODE_END) / (WALK_END - EXPLODE_END)) * (N - 1);
  const seg = Math.min(N - 2, Math.floor(k));
  return seg + smooth(clamp01((k - seg - 0.25) / 0.5));
}
const nearOf = (p: number, index: number) => 1 - clamp01(Math.abs(posOf(p) - index));

/* One slab of the stack, drawn in the isometric plane. */
function Plate({
  index,
  size,
  progress,
}: {
  index: number;
  size: number;
  progress: MotionValue<number>;
}) {
  const group = skillGroups[index];
  const color = COLORS[index];
  const { Icon } = TECH[groupIcon[group.label] ?? "react"];
  const level = (N - 1) / 2 - index; // top layer first

  const near = useTransform(progress, (p) => nearOf(p, index));
  const z = useTransform(progress, (p) => {
    const e = explodeOf(p);
    return level * size * (0.035 + e * 0.235) + nearOf(p, index) * e * size * 0.05;
  });
  // The layer you are reading slides out of the stack toward the text.
  const x = useTransform(progress, (p) => nearOf(p, index) * explodeOf(p) * size * 0.22);
  const opacity = useTransform(progress, (p) => 1 - explodeOf(p) * (1 - nearOf(p, index)) * 0.45);

  return (
    <m.div
      style={{
        z,
        x,
        opacity,
        borderColor: `${color}66`,
        background: `linear-gradient(135deg, ${color}38, rgba(15,13,12,0.9) 62%)`,
      }}
      className="absolute inset-0 overflow-hidden rounded-[14%] border"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(${color}55 1px, transparent 1px), linear-gradient(90deg, ${color}55 1px, transparent 1px)`,
          backgroundSize: "12.5% 12.5%",
        }}
      />
      <m.div
        style={{ opacity: near, boxShadow: `inset 0 0 ${size * 0.25}px ${color}aa` }}
        className="absolute inset-0 rounded-[14%]"
      />
      <span
        className="absolute top-[9%] left-[9%] font-mono text-[10px] tracking-[0.2em] uppercase"
        style={{ color }}
      >
        L{index + 1}
      </span>
      <span className="absolute inset-0 grid place-items-center" style={{ color }}>
        <Icon width={size * 0.26} height={size * 0.26} />
      </span>
    </m.div>
  );
}

function Panel({ index, pos }: { index: number; pos: MotionValue<number> }) {
  const group = skillGroups[index];
  const color = COLORS[index];
  const opacity = useTransform(pos, (v) => 1 - clamp01(Math.abs(v - index) * 2.2));
  const y = useTransform(pos, (v) => (index - v) * 46);
  return (
    <m.div style={{ opacity, y }} className="absolute inset-x-0 top-0">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs tracking-[0.2em]" style={{ color }}>
          LAYER {String(index + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
        </span>
        <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${color}88, transparent)` }} />
      </div>
      <h3 className="display mt-3 text-[clamp(2rem,4.6vw,4rem)]">{group.label}</h3>
      <ul className="mt-5 flex flex-wrap gap-2 lg:mt-7 lg:gap-2.5">
        {group.items.map((item) => (
          <li
            key={item}
            className="rounded-full border px-3.5 py-1.5 text-[13px] font-medium text-white/85 lg:px-4 lg:py-2 lg:text-[15px]"
            style={{ borderColor: `${color}44`, background: `${color}12` }}
          >
            {item}
          </li>
        ))}
      </ul>
    </m.div>
  );
}

/**
 * "The stack", taken literally: six slabs sit in a tight isometric pile. Scroll
 * and it pulls apart like an exploded product diagram, then each layer slides
 * out in turn while its tools are listed beside it.
 */
function ExplodedStack() {
  const ref = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(240);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const explode = useTransform(scrollYProgress, explodeOf);
  const pos = useTransform(scrollYProgress, posOf);
  const spin = useTransform(scrollYProgress, [0, 1], [-52, -30]);
  const tilt = useTransform(explode, [0, 1], [50, 60]);
  const transform = useMotionTemplate`rotateX(${tilt}deg) rotateZ(${spin}deg)`;
  const panelOpacity = useTransform(explode, [0.5, 1], [0, 1]);
  const hintOpacity = useTransform(explode, [0, 0.5], [1, 0]);
  const railScale = useTransform(pos, [0, N - 1], [1 / N, 1]);

  return (
    <section ref={ref} id="skills" className="relative z-10 h-[400vh]">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden px-6 pt-20 pb-8 lg:px-12 lg:pt-24">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.22em] text-white/25">04</span>
          <span className="h-px w-8 bg-white/15" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-white/45 uppercase">
            Capabilities — the toolkit
          </span>
        </div>

        <div className="mx-auto grid w-full max-w-7xl flex-1 grid-rows-[45%_1fr] items-center lg:grid-cols-2 lg:grid-rows-1 lg:gap-10">
          {/* Isometric stack */}
          <div className="relative grid h-full place-items-center" style={{ perspective: 1800 }}>
            <m.div
              ref={box}
              style={{ transform, transformStyle: "preserve-3d" }}
              className="relative aspect-square w-[clamp(130px,34vw,200px)] lg:w-[clamp(200px,21vw,310px)]"
            >
              {skillGroups.map((g, i) => (
                <Plate key={g.label} index={i} size={size} progress={scrollYProgress} />
              ))}
            </m.div>
            <m.p
              style={{ opacity: hintOpacity }}
              className="absolute bottom-2 font-mono text-[10px] tracking-[0.3em] text-white/30 uppercase"
            >
              Scroll to open the stack
            </m.p>
          </div>

          {/* Layer read-out */}
          <m.div style={{ opacity: panelOpacity }} className="relative h-full lg:h-[340px]">
            {skillGroups.map((g, i) => (
              <Panel key={g.label} index={i} pos={pos} />
            ))}
          </m.div>
        </div>

        {/* Progress through the layers */}
        <div className="mx-auto h-px w-full max-w-7xl bg-white/[0.07]">
          <m.div
            style={{ scaleX: railScale, background: "linear-gradient(90deg,#FFB15C,#FF6B2C,#FF3D77)" }}
            className="h-full origin-left"
          />
        </div>
      </div>
    </section>
  );
}

function StaticSkills() {
  return (
    <section id="skills" className="relative z-10 px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="04" label="Capabilities" title="The toolkit" />
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <div key={g.label}>
              <h3 className="font-display text-xl font-bold" style={{ color: COLORS[i] }}>
                {g.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{g.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Skills() {
  const reduced = useReducedMotion();
  return reduced ? <StaticSkills /> : <ExplodedStack />;
}
