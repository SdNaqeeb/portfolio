import { TECH, TECH_ORDER } from "@/components/TechIcons";

/**
 * Infinite CSS marquee. The track holds the list twice and translates -50%,
 * so the loop is seamless with no JS and no layout thrash.
 */
export default function TechMarquee() {
  const row = [...TECH_ORDER, ...TECH_ORDER];

  return (
    <section
      aria-label="Technologies"
      className="relative z-10 overflow-hidden border-y border-white/[0.06] py-7"
    >
      <div
        className="flex"
        style={{
          maskImage:
            "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)",
        }}
      >
        <div
          className="marquee-track flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
          style={{ ["--marquee-duration" as string]: "46s" }}
        >
          {row.map((key, i) => {
            const { Icon, label, color } = TECH[key];
            return (
              <div
                key={`${key}-${i}`}
                className="group flex shrink-0 items-center gap-3"
              >
                <span
                  className="text-white/25 transition-colors duration-300 group-hover:text-[var(--tint)]"
                  style={{ ["--tint" as string]: color }}
                >
                  <Icon width={22} height={22} />
                </span>
                <span className="font-mono text-[12px] tracking-[0.12em] whitespace-nowrap text-white/25 uppercase transition-colors duration-300 group-hover:text-white/70">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
