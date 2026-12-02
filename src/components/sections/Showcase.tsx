"use client";

import {
  AnimatePresence,
  m,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { projects, type Project } from "@/lib/site";
import { clamp01, drawGenie, lerp, smooth, type Rect } from "@/lib/genie";
import { getScreen, SCREEN_ASPECT } from "@/lib/screens";
import { useReducedMotion } from "@/lib/useReducedMotion";
import ProjectsGrid, { Detail } from "@/components/sections/ProjectsGrid";

/* ------------------------------------------------------------------
   Scroll timeline, measured in screens of scroll:
   [ intro: laptop screen shrinks into a window ][ one screen per morph ][ tail ]
   ------------------------------------------------------------------ */
const N = projects.length;
const INTRO = 1;
const TAIL = 0.6;
const UNITS = INTRO + (N - 1) + TAIL;
/** Must match COVER_BLEED in LaptopScene so the 3D → 2D hand-off lines up. */
const COVER_BLEED = 1.04;

function phase(p: number) {
  const u = p * UNITS;
  const k = Math.max(0, u - INTRO);
  const seg = Math.min(N - 2, Math.floor(k));
  // Hold each project for a beat, morph through the middle of the step.
  const t = smooth(clamp01((clamp01(k - seg) - 0.2) / 0.6));
  return { u, intro: clamp01(u / INTRO), seg, t, pos: seg + t };
}

function computeLayout(W: number, H: number) {
  const desktop = W >= 1024;
  const margin = desktop ? Math.max(48, (W - 1440) / 2 + 48) : 16;
  const coverW = Math.max(W, H * SCREEN_ASPECT) * COVER_BLEED;
  const cover: Rect = {
    w: coverW,
    h: coverW / SCREEN_ASPECT,
    x: (W - coverW) / 2,
    y: (H - coverW / SCREEN_ASPECT) / 2,
  };

  if (desktop) {
    const w = Math.min(W * 0.5, 820, (H - 250) * SCREEN_ASPECT);
    const h = w / SCREEN_ASPECT;
    const x = W - margin - w;
    return {
      cover,
      rest: { x, y: (H - h) / 2 - 24, w, h },
      dock: { y: H - 64, gap: 64, icon: 48 },
      text: { left: margin, width: Math.max(240, x - margin - 56) },
    };
  }
  const w = Math.min(W - 32, 560);
  const h = w / SCREEN_ASPECT;
  return {
    cover,
    rest: { x: (W - w) / 2, y: H - 118 - h, w, h },
    dock: { y: H - 52, gap: 52, icon: 40 },
    text: { left: margin, width: W - margin * 2 },
  };
}

/* ------------------------------------------------------------------
   Morphing title — PowerPoint "Morph", per letter.
   Letters the two titles share fly to their new spot; the rest fade.
   ------------------------------------------------------------------ */
type Glyph = { key: string; ch: string; from: number; to: number; kind: "move" | "out" | "in" };

function pairGlyphs(a: string, b: string, xa: number[], xb: number[]): Glyph[] {
  const used = new Set<number>();
  const out: Glyph[] = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] === " ") continue;
    let j = -1;
    for (let k = 0; k < b.length; k++) {
      if (!used.has(k) && b[k] === a[i]) {
        j = k;
        break;
      }
    }
    if (j >= 0) {
      used.add(j);
      out.push({ key: `m${i}`, ch: a[i], from: xa[i], to: xb[j], kind: "move" });
    } else {
      out.push({ key: `o${i}`, ch: a[i], from: xa[i], to: xa[i], kind: "out" });
    }
  }
  for (let j = 0; j < b.length; j++) {
    if (b[j] !== " " && !used.has(j)) {
      out.push({ key: `i${j}`, ch: b[j], from: xb[j], to: xb[j], kind: "in" });
    }
  }
  return out;
}

function GlyphSpan({ glyph, index, t }: { glyph: Glyph; index: number; t: MotionValue<number> }) {
  const { kind, from, to } = glyph;
  const lift = index % 2 ? 16 : -16;
  const x = useTransform(t, [0, 1], [from, to]);
  const y = useTransform(t, (v) => {
    if (kind === "move") return Math.sin(v * Math.PI) * lift;
    if (kind === "out") return -22 * clamp01(v / 0.45);
    return 22 * (1 - clamp01((v - 0.55) / 0.45));
  });
  const opacity = useTransform(t, (v) => {
    if (kind === "move") return 1;
    if (kind === "out") return 1 - clamp01(v / 0.45);
    return clamp01((v - 0.55) / 0.45);
  });
  return (
    <m.span className="absolute top-0 left-0 whitespace-pre will-change-transform" style={{ x, y, opacity }}>
      {glyph.ch}
    </m.span>
  );
}

function MorphTitle({
  titles,
  seg,
  t,
  width,
}: {
  titles: string[];
  seg: number;
  t: MotionValue<number>;
  width: number;
}) {
  const measureRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<{ xs: number[][]; scale: number } | null>(null);

  useEffect(() => {
    let alive = true;
    const measure = () => {
      const el = measureRef.current;
      if (!el || !alive) return;
      const rows = Array.from(el.children) as HTMLElement[];
      const xs = rows.map((row) =>
        Array.from(row.children).map((c) => (c as HTMLElement).offsetLeft),
      );
      const widest = Math.max(...rows.map((r) => r.offsetWidth), 1);
      setMetrics({ xs, scale: Math.min(1, width / widest) });
    };
    measure();
    document.fonts?.ready.then(measure);
    return () => {
      alive = false;
    };
  }, [titles, width]);

  const glyphs = useMemo(
    () =>
      metrics
        ? pairGlyphs(titles[seg], titles[seg + 1], metrics.xs[seg], metrics.xs[seg + 1])
        : [],
    [metrics, seg, titles],
  );

  return (
    <div
      aria-hidden
      className="display relative h-[1.15em] text-[2.5rem] leading-[1.15] lg:text-[3.25rem]"
      style={{ transform: `scale(${metrics?.scale ?? 1})`, transformOrigin: "left center" }}
    >
      {/* Invisible copy of every title, used only to measure letter positions */}
      <div ref={measureRef} className="invisible absolute top-0 left-0">
        {titles.map((title) => (
          <div key={title} className="absolute top-0 left-0 whitespace-nowrap">
            {Array.from(title).map((ch, i) => (
              <span key={i} className="inline-block whitespace-pre">
                {ch}
              </span>
            ))}
          </div>
        ))}
      </div>
      {glyphs.map((g, i) => (
        <GlyphSpan key={`${seg}-${g.key}`} glyph={g} index={i} t={t} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Copy({
  project,
  index,
  pos,
  active,
  onOpen,
}: {
  project: Project;
  index: number;
  pos: MotionValue<number>;
  active: boolean;
  onOpen: () => void;
}) {
  const opacity = useTransform(pos, (v) => 1 - clamp01(Math.abs(v - index) * 2.4));
  const y = useTransform(pos, (v) => (index - v) * 44);
  return (
    <m.div
      style={{ opacity, y, pointerEvents: active ? "auto" : "none" }}
      className="absolute inset-x-0 top-0"
      aria-hidden={!active}
    >
      <p className="text-sm font-medium lg:text-base" style={{ color: project.accent }}>
        {project.subtitle} · {project.year}
      </p>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted lg:mt-5 lg:line-clamp-none lg:text-[15px]">
        {project.blurb}
      </p>
      <div className="mt-6 hidden flex-wrap gap-1.5 lg:flex">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-white/50"
          >
            {s}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2.5 lg:mt-7">
        <button
          onClick={onOpen}
          tabIndex={active ? 0 : -1}
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03]"
        >
          <Maximize2 size={14} />
          Case study
        </button>
        {project.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={active ? 0 : -1}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-sm text-white/80 transition-colors hover:border-white/30 hover:text-white"
          >
            {l.label}
            <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </m.div>
  );
}

function DockIcon({
  project,
  index,
  pos,
  onClick,
}: {
  project: Project;
  index: number;
  pos: MotionValue<number>;
  onClick: () => void;
}) {
  const near = useTransform(pos, (v) => 1 - clamp01(Math.abs(v - index)));
  const scale = useTransform(near, [0, 1], [1, 1.28]);
  const y = useTransform(near, [0, 1], [0, -7]);
  const initials = project.title
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return (
    <m.button
      onClick={onClick}
      aria-label={`Show ${project.title}`}
      title={project.title}
      style={{
        scale,
        y,
        transformOrigin: "50% 100%",
        background: `linear-gradient(150deg, ${project.accent}, ${project.accent}66)`,
      }}
      className="relative grid h-10 w-10 place-items-center rounded-xl font-display text-xs font-bold text-black/80 shadow-lg lg:h-12 lg:w-12 lg:rounded-2xl lg:text-sm"
    >
      {initials}
      <m.span
        style={{ opacity: near }}
        className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white/80"
      />
    </m.button>
  );
}

function Stage() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const screens = useRef<HTMLCanvasElement[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [seg, setSeg] = useState(0);
  const [active, setActive] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const t = useTransform(scrollYProgress, (p) => phase(p).t);
  const pos = useTransform(scrollYProgress, (p) => phase(p).pos);
  const intro = useTransform(scrollYProgress, (p) => phase(p).intro);
  // Invisible until pinned, so it can slide into place underneath the hero.
  const stageOpacity = useTransform(scrollYProgress, [0, 0.004], [0, 1]);
  const stagePointer = useTransform(scrollYProgress, (p) => (p > 0 ? "auto" : "none"));
  const uiOpacity = useTransform(intro, [0.4, 1], [0, 1]);
  const uiY = useTransform(intro, [0.4, 1], [40, 0]);
  const accent = useTransform(
    pos,
    projects.map((_, i) => i),
    projects.map((p) => p.accent),
  );
  const glow = useMotionTemplate`radial-gradient(closest-side, ${accent}, transparent)`;
  const counterY = useTransform(pos, (v) => `${-v * 1.5}em`);

  const L = useMemo(() => computeLayout(size.w, size.h), [size]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const s = screens.current;
    if (!canvas || !ctx || !s.length || !size.w) return;

    const dpr = canvas.width / size.w;
    const layout = computeLayout(size.w, size.h);
    const ph = phase(scrollYProgress.get());
    const icon = (i: number) => ({
      x: size.w / 2 + (i - (N - 1) / 2) * layout.dock.gap,
      y: layout.dock.y,
      w: layout.dock.icon * 0.6,
    });

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size.w, size.h);
    ctx.imageSmoothingQuality = "high";

    if (ph.u < INTRO) {
      // Laptop display (full-bleed) settles into a floating window.
      const e = ph.intro < 0.5 ? 4 * ph.intro ** 3 : 1 - Math.pow(-2 * ph.intro + 2, 3) / 2;
      const a = layout.cover, b = layout.rest;
      drawGenie(
        ctx,
        s[0],
        { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), w: lerp(a.w, b.w, e), h: lerp(a.h, b.h, e) },
        icon(0),
        0,
      );
      return;
    }
    // Current window is sucked into its dock icon; the next pours out of its own.
    drawGenie(ctx, s[ph.seg], layout.rest, icon(ph.seg), clamp01(ph.t / 0.55));
    drawGenie(ctx, s[ph.seg + 1], layout.rest, icon(ph.seg + 1), 1 - clamp01((ph.t - 0.45) / 0.55));
  }, [scrollYProgress, size]);

  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      setSize({ w: el.clientWidth, h: el.clientHeight }),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !size.w) return;
    if (!screens.current.length) {
      screens.current = projects.map((p, i) => getScreen(p, i));
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size.w * dpr);
    canvas.height = Math.round(size.h * dpr);
    draw();
  }, [size, draw]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const ph = phase(p);
    setSeg(ph.seg);
    setActive(Math.round(ph.pos));
    draw();
  });

  const jumpTo = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (distance * (INTRO + i)) / UNITS, behavior: "smooth" });
  };

  const openProject = projects.find((p) => p.id === openId) ?? null;
  const titles = useMemo(() => projects.map((p) => p.title), []);

  return (
    <section
      ref={sectionRef}
      aria-label="Selected work"
      className="relative z-20 -mt-[100vh]"
      style={{ height: `${(UNITS + 1) * 100}vh` }}
    >
      {/* Nav target: lands just after the intro, with the first project settled */}
      <span id="work" className="pointer-events-none absolute inset-x-0 top-[100vh] bottom-0" />

      <m.div
        ref={stickyRef}
        style={{ opacity: stageOpacity, pointerEvents: stagePointer }}
        className="sticky top-0 h-screen overflow-hidden bg-bg"
      >
        {/* Accent glow behind the window — colour blends between projects */}
        {size.w > 0 && (
          <m.div
            aria-hidden
            className="absolute opacity-[0.22] blur-3xl"
            style={{
              background: glow,
              left: L.rest.x - L.rest.w * 0.2,
              top: L.rest.y - L.rest.h * 0.3,
              width: L.rest.w * 1.4,
              height: L.rest.h * 1.6,
            }}
          />
        )}

        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />

        {size.w > 0 && (
          <m.div
            style={{ opacity: uiOpacity, y: uiY, left: L.text.left, width: L.text.width }}
            className="absolute top-[84px] lg:top-1/2 lg:-mt-[230px]"
          >
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-white/40 lg:mb-6">
              <span className="relative block h-[1.5em] overflow-hidden leading-[1.5em]">
                <m.span style={{ y: counterY }} className="block">
                  {projects.map((p, i) => (
                    <span key={p.id} className="block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  ))}
                </m.span>
              </span>
              <span className="h-px w-8 bg-white/15" />
              <span className="uppercase">
                Selected work / {String(N).padStart(2, "0")}
              </span>
            </div>

            <h2 className="sr-only">{projects[active].title}</h2>
            <MorphTitle titles={titles} seg={seg} t={t} width={L.text.width} />

            <div className="relative mt-3 h-[210px] lg:mt-5 lg:h-[320px]">
              {projects.map((p, i) => (
                <Copy
                  key={p.id}
                  project={p}
                  index={i}
                  pos={pos}
                  active={i === active}
                  onOpen={() => setOpenId(p.id)}
                />
              ))}
            </div>
          </m.div>
        )}

        {/* Dock — the genie effect aims at these icons */}
        <m.div
          style={{ opacity: uiOpacity }}
          className="absolute inset-x-0 bottom-8 flex justify-center lg:bottom-10"
        >
          <div className="relative flex gap-3 lg:gap-4">
            <div className="glass absolute -inset-x-3 -top-2.5 -bottom-3.5 rounded-[22px]" />
            {projects.map((p, i) => (
              <DockIcon key={p.id} project={p} index={i} pos={pos} onClick={() => jumpTo(i)} />
            ))}
          </div>
        </m.div>
      </m.div>

      <AnimatePresence>
        {openProject && (
          <Detail project={openProject} onClose={() => setOpenId(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

/** Scroll-driven morph stage; falls back to the plain grid for reduced motion. */
export default function Showcase() {
  const reduced = useReducedMotion();
  return reduced ? <ProjectsGrid /> : <Stage />;
}
