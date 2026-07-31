import { skillGroups } from "@/lib/site";
import { TECH, type TechKey } from "@/components/TechIcons";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/SectionHeading";

/** Maps a skill group to a representative logo. */
const groupIcon: Record<string, TechKey> = {
  Frontend: "react",
  "Backend & Integration": "node",
  Mobile: "reactnative",
  Database: "postgres",
  "AI & Design": "gemini",
  "Tools & Cloud": "git",
};

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="04"
          label="Capabilities"
          title="The toolkit"
          description="What I reach for, grouped by where it sits in the stack."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const key = groupIcon[group.label] ?? "react";
            const { Icon, color } = TECH[key];
            return (
              <Reveal key={group.label} delay={i * 0.07}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-[#0B0D13]/60 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-white/[0.14]">
                  <div
                    className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(400px circle at 50% 0%, ${color}12, transparent 65%)`,
                    }}
                  />

                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/40 transition-colors duration-500 group-hover:text-[var(--tint)]"
                        style={{ ["--tint" as string]: color }}
                      >
                        <Icon width={19} height={19} />
                      </span>
                      <h3 className="font-display text-lg font-bold tracking-[-0.02em]">
                        {group.label}
                      </h3>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-1.5 text-[12px] text-white/55 transition-colors duration-300 hover:border-white/15 hover:text-white/85"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
