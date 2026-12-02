"use client";

import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/site";
import SectionHeading from "@/components/SectionHeading";

type Job = (typeof experience)[number];

/**
 * Stacking deck: each card pins near the top of the screen, and as the next
 * one slides over it, it tips back into the page, shrinks and dims.
 */
function JobCard({
  job,
  index,
  total,
  progress,
}: {
  job: Job;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const behind = total - 1 - index; // how many cards will end up on top of this one
  const range: [number, number] = [index / total, 1];
  const scale = useTransform(progress, range, [1, 1 - behind * 0.07]);
  const rotateX = useTransform(progress, range, [0, behind * 9]);
  const shade = useTransform(progress, range, [0, behind * 0.55]);
  const accent = job.current ? "#FFB15C" : "#FF6B2C";

  return (
    <div
      className="lg:sticky"
      style={{ top: `calc(7rem + ${index * 28}px)`, perspective: 1400 }}
    >
      <m.article
        style={{ scale, rotateX, transformOrigin: "50% 0%" }}
        className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#0f0d0c] p-7 shadow-[0_-24px_80px_-20px_rgba(0,0,0,0.9)] max-lg:transform-none! sm:p-10 lg:p-12"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{ background: `linear-gradient(90deg,transparent,${accent},transparent)` }}
        />
        <div
          className="pointer-events-none absolute -top-40 -left-20 h-80 w-[36rem] rounded-full opacity-[0.13] blur-3xl"
          style={{ background: accent }}
        />
        <span className="pointer-events-none absolute top-6 right-8 font-display text-[7rem] leading-none font-bold tracking-[-0.06em] text-white/[0.04] lg:text-[11rem]">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.16em] text-white/45">
                {job.period}
              </span>
              {job.current && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-emerald-300 uppercase">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Current
                </span>
              )}
            </div>
            <h3 className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)]">{job.company}</h3>
            <p className="mt-3 text-sm text-white/65">{job.role}</p>
            <p className="mt-1 font-mono text-[11px] text-white/30">{job.location}</p>
          </div>

          <ol className="space-y-3.5 lg:col-span-7">
            {job.points.map((p, i) => (
              <li key={p} className="flex gap-4 text-[14px] leading-relaxed text-muted">
                <span className="mt-0.5 font-mono text-[10px] text-white/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p}
              </li>
            ))}
          </ol>
        </div>

        {/* Dims the card as it sinks behind the next one */}
        <m.div
          aria-hidden
          style={{ opacity: shade }}
          className="pointer-events-none absolute inset-0 bg-black max-lg:hidden"
        />
      </m.article>
    </div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 112px", "end end"],
  });

  return (
    <section id="experience" className="relative z-10 px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="03" label="Experience" title="Where I've worked" />

        <div ref={ref} className="mt-16 space-y-8 lg:space-y-[18vh] lg:pb-[10vh]">
          {experience.map((job, i) => (
            <JobCard
              key={job.company}
              job={job}
              index={i}
              total={experience.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
