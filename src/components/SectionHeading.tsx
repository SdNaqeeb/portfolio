import Reveal from "@/components/motion/Reveal";

export default function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}>
      <Reveal>
        <div
          className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
        >
          <span className="font-mono text-[11px] tracking-[0.22em] text-white/25">
            {index}
          </span>
          <span className="h-px w-8 bg-white/15" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-white/45 uppercase">
            {label}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="display mt-5 text-[clamp(2.1rem,5.5vw,4rem)]">{title}</h2>
      </Reveal>

      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-[15px] leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
