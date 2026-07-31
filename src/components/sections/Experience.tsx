"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/site";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      className="relative z-10 px-6 py-28 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="03"
          label="Experience"
          title="Where I've worked"
        />

        <div ref={ref} className="relative mt-16 pl-8 sm:pl-12">
          {/* Track + scroll-drawn progress line */}
          <div className="absolute top-2 bottom-2 left-[3px] w-px bg-white/[0.08]" />
          <m.div
            style={{ height }}
            className="absolute top-2 left-[3px] w-px origin-top"
          >
            <div
              className="h-full w-full"
              style={{
                background: "linear-gradient(180deg,#5EE7FF,#7C5CFF,transparent)",
              }}
            />
          </m.div>

          <div className="space-y-16">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 0.1}>
                <div className="relative">
                  {/* Node */}
                  <span className="absolute top-2 -left-8 sm:-left-12">
                    <span
                      className={`block h-[7px] w-[7px] rounded-full ${
                        job.current ? "bg-emerald-400" : "bg-white/30"
                      }`}
                      style={{ marginLeft: 0 }}
                    />
                    {job.current && (
                      <span className="pulse-ring absolute inset-0 h-[7px] w-[7px] rounded-full bg-emerald-400" />
                    )}
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-white/40">
                      {job.period}
                    </span>
                    {job.current && (
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-emerald-300 uppercase">
                        Current
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-[clamp(1.5rem,3.2vw,2.15rem)] font-bold tracking-[-0.035em]">
                    {job.company}
                  </h3>
                  <p className="mt-1 text-sm text-white/60">{job.role}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-white/30">
                    {job.location}
                  </p>

                  <ul className="mt-6 space-y-3 border-l border-white/[0.07] pl-5">
                    {job.points.map((p) => (
                      <li
                        key={p}
                        className="text-[14px] leading-relaxed text-muted"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
