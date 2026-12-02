"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink, Play, X } from "lucide-react";
import { projects, type Project } from "@/lib/site";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/SectionHeading";

const spring = { type: "spring" as const, stiffness: 260, damping: 32, mass: 0.9 };

function LinkIcon({ kind }: { kind: Project["links"][number]["kind"] }) {
  if (kind === "store") return <Play size={14} />;
  if (kind === "code") return <ExternalLink size={14} />;
  return <ArrowUpRight size={14} />;
}

function Card({
  project,
  onOpen,
  featured,
}: {
  project: Project;
  onOpen: () => void;
  featured: boolean;
}) {
  return (
    <m.article
      layoutId={`card-${project.id}`}
      onClick={onOpen}
      transition={spring}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0f0d0c]/60 p-6 backdrop-blur-sm sm:p-8"
      whileHover={{ y: -4 }}
    >
      {/* Accent wash that blooms on hover */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at 50% 0%, ${project.accent}14, transparent 62%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-40 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
        }}
      />

      <div className="relative flex h-full flex-col">
        <div className="mb-5 flex items-start justify-between gap-4">
          <m.span
            layoutId={`year-${project.id}`}
            transition={spring}
            className="font-mono text-[11px] tracking-[0.18em] text-white/30"
          >
            {project.year}
          </m.span>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-white/40 transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/5 group-hover:text-white">
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        <m.h3
          layoutId={`title-${project.id}`}
          transition={spring}
          className={`font-display font-bold tracking-[-0.035em] ${
            featured ? "text-[clamp(1.6rem,3.4vw,2.5rem)]" : "text-2xl"
          }`}
        >
          {project.title}
        </m.h3>

        <m.p
          layoutId={`subtitle-${project.id}`}
          transition={spring}
          className="mt-1.5 text-sm"
          style={{ color: project.accent }}
        >
          {project.subtitle}
        </m.p>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
          {project.blurb}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.slice(0, featured ? 6 : 4).map((s) => (
            <span
              key={s}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-white/45"
            >
              {s}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.links.map((l) => (
              <span
                key={l.href}
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wide uppercase"
                style={{
                  color: project.accent,
                  background: `${project.accent}12`,
                }}
              >
                <LinkIcon kind={l.kind} />
                {l.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </m.article>
  );
}

export function Detail({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto overscroll-contain p-4 py-[6vh] sm:p-6 sm:py-[8vh]">
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-lg"
        onClick={onClose}
      />

      <m.article
        layoutId={`card-${project.id}`}
        transition={spring}
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#0f0d0c] shadow-[0_40px_120px_-24px_rgba(0,0,0,0.95)]"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <div
          className="absolute inset-x-0 top-0 h-40 opacity-50"
          style={{
            background: `radial-gradient(700px circle at 30% 0%, ${project.accent}22, transparent 70%)`,
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background: `linear-gradient(90deg,transparent,${project.accent},transparent)`,
          }}
        />

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white"
        >
          <X size={16} />
        </button>

        <div className="relative p-6 sm:p-10">
          <m.span
            layoutId={`year-${project.id}`}
            transition={spring}
            className="font-mono text-[11px] tracking-[0.18em] text-white/30"
          >
            {project.year}
          </m.span>

          <m.h3
            layoutId={`title-${project.id}`}
            transition={spring}
            className="mt-3 font-display text-[clamp(2rem,5.5vw,3.25rem)] font-bold tracking-[-0.04em]"
          >
            {project.title}
          </m.h3>

          <m.p
            layoutId={`subtitle-${project.id}`}
            transition={spring}
            className="mt-1.5 text-sm"
            style={{ color: project.accent }}
          >
            {project.subtitle}
          </m.p>

          {/* Everything below fades in after the morph settles */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {project.links.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2.5">
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03]"
                    style={{ background: project.accent }}
                  >
                    <LinkIcon kind={l.kind} />
                    {l.label}
                  </a>
                ))}
              </div>
            )}

            <div className="mt-9 grid gap-7 sm:grid-cols-2">
              <div>
                <p className="eyebrow mb-2.5">The problem</p>
                <p className="text-sm leading-relaxed text-muted">
                  {project.problem}
                </p>
              </div>
              <div>
                <p className="eyebrow mb-2.5">What I built</p>
                <p className="text-sm leading-relaxed text-muted">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="mt-9">
              <p className="eyebrow mb-3.5">Highlights</p>
              <ul className="space-y-2.5">
                {project.highlights.map((h, i) => (
                  <m.li
                    key={h}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.26 + i * 0.06, duration: 0.4 }}
                    className="flex gap-3 text-sm leading-relaxed text-muted"
                  >
                    <span
                      className="mt-[7px] h-1 w-1 shrink-0 rounded-full"
                      style={{ background: project.accent }}
                    />
                    {h}
                  </m.li>
                ))}
              </ul>
            </div>

            <div className="mt-9 border-t border-white/[0.07] pt-6">
              <p className="eyebrow mb-3">Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-white/55"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </m.div>
        </div>
      </m.article>
    </div>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openProject = projects.find((p) => p.id === openId) ?? null;

  return (
    <section id="work" className="relative z-10 px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="01"
          label="Selected work"
          title="Things I've shipped"
          description="Five products spanning AI tooling, EdTech platforms, and a published Android app. Click any card for the full story."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-6">
          {projects.map((p, i) => (
            <Reveal
              key={p.id}
              delay={i * 0.07}
              className={p.featured ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <div className="h-full">
                <Card
                  project={p}
                  featured={Boolean(p.featured)}
                  onOpen={() => setOpenId(p.id)}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openProject && (
          <Detail project={openProject} onClose={() => setOpenId(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
