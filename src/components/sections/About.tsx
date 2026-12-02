import Image from "next/image";
import { MapPin } from "lucide-react";
import { about, site, stats } from "@/lib/site";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";
import PortraitReveal from "@/components/fx/PortraitReveal";
import ScrubText from "@/components/fx/ScrubText";

export default function About() {
  return (
    <section id="about" className="relative z-10 px-6 py-28 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="02"
          label="About"
          title="Engineer, shipper, team lead"
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait — graded to sit inside the dark palette, full colour on hover */}
          <div className="lg:col-span-5">
            <PortraitReveal src={site.photo}>
            <div className="group relative">
              <div className="relative overflow-hidden rounded-3xl border border-white/10">
                <Image
                  src={site.photo}
                  alt={`${site.name} — ${site.role}`}
                  width={720}
                  height={720}
                  priority={false}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="w-full object-cover brightness-[0.78] contrast-[1.08] saturate-[0.25] transition-all duration-700 ease-out group-hover:brightness-100 group-hover:saturate-100"
                />

                {/* Duotone wash + vignette, both retreat on hover */}
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-color opacity-70 transition-opacity duration-700 group-hover:opacity-0"
                  style={{
                    background:
                      "linear-gradient(150deg,#FFB15C 0%,#FF6B2C 55%,#FF3D77 100%)",
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-700 group-hover:opacity-40"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 70% at 50% 35%, transparent 25%, rgba(7,6,6,0.85) 100%)",
                  }}
                />

                {/* Location plate */}
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/50 px-3.5 py-2 backdrop-blur-md">
                  <MapPin size={13} className="text-white/50" />
                  <span className="font-mono text-[11px] tracking-[0.14em] text-white/70 uppercase">
                    {site.location}
                  </span>
                </div>
              </div>

              {/* Corner ticks */}
              <span className="absolute -top-px -left-px h-6 w-6 rounded-tl-3xl border-t-2 border-l-2 border-white/25" />
              <span className="absolute -right-px -bottom-px h-6 w-6 rounded-br-3xl border-r-2 border-b-2 border-white/25" />
            </div>
            </PortraitReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrubText
              text={about.headline}
              className="font-display text-[clamp(1.4rem,3vw,2.2rem)] leading-[1.3] font-semibold tracking-[-0.025em] text-white"
            />

            <div className="mt-8 space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.08 + i * 0.08}>
                  <p className="text-[15px] leading-relaxed text-muted">{p}</p>
                </Reveal>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05] sm:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={0.1 + i * 0.07}>
                  <div className="h-full bg-[#0f0d0c] p-5">
                    <p className="font-display text-3xl font-bold tracking-tight text-white">
                      <Counter
                        to={s.value}
                        suffix={s.suffix}
                        decimals={"decimals" in s ? (s.decimals as number) : 0}
                      />
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] leading-relaxed tracking-[0.1em] text-white/35 uppercase">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
