import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import { awards, certifications, education } from "@/lib/site";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Education() {
  return (
    <section className="relative z-10 px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="05"
          label="Credentials"
          title="Education & certifications"
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-5">
          {/* Degree */}
          <Reveal className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0f0d0c]/60 p-8 backdrop-blur-sm">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-40"
                style={{
                  background:
                    "radial-gradient(400px circle at 30% 0%, #FFB15C1F, transparent 70%)",
                }}
              />
              <div className="relative">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent">
                  <GraduationCap size={20} />
                </span>
                <p className="mt-6 font-mono text-[11px] tracking-[0.16em] text-white/35">
                  {education.period}
                </p>
                <h3 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.03em]">
                  {education.school}
                </h3>
                <p className="mt-2 text-sm text-white/60">{education.degree}</p>
                <p className="mt-1 font-mono text-[11px] text-white/30">
                  {education.location}
                </p>
                <div className="mt-6 inline-flex items-baseline gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5">
                  <span className="font-display text-2xl font-bold text-gradient">
                    {education.grade.split(" ")[0]}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
                    CGPA
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Certifications */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="h-full rounded-3xl border border-white/[0.07] bg-[#0f0d0c]/60 p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent-2">
                  <ShieldCheck size={20} />
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.025em]">
                  Certifications
                </h3>
              </div>

              <ul className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.05] sm:grid-cols-2">
                {certifications.map((c) => (
                  <li
                    key={c}
                    className="bg-[#0f0d0c] px-4 py-3.5 text-[13px] text-white/60 transition-colors hover:bg-[#161312] hover:text-white/90"
                  >
                    {c}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-amber-300">
                  <Award size={20} />
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.025em]">
                  Awards
                </h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {awards.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-amber-300/20 bg-amber-300/[0.07] px-4 py-2 text-[12px] text-amber-200/85"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
