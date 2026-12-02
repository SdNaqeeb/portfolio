"use client";

import {
  m,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Youtube } from "lucide-react";
import { site, socials } from "@/lib/site";
import Reveal from "@/components/motion/Reveal";
import Magnetic from "@/components/fx/Magnetic";

const links = [
  { label: "GitHub", href: socials.github, Icon: Github, handle: "@SdNaqeeb" },
  { label: "LinkedIn", href: socials.linkedin, Icon: Linkedin, handle: "Syed Naqeeb" },
  { label: "YouTube", href: socials.youtube, Icon: Youtube, handle: "Channel" },
];

/**
 * The closing shot. The two headline lines slide in from opposite sides and
 * lock together as you arrive, a warm spotlight follows the cursor across a
 * faint grid, and the email itself is the button.
 */
export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.2"] });
  const lineA = useTransform(scrollYProgress, [0, 1], ["-22%", "0%"]);
  const lineB = useTransform(scrollYProgress, [0, 1], ["22%", "0%"]);
  const headOpacity = useTransform(scrollYProgress, [0, 0.6], [0.15, 1]);

  const mx = useSpring(useMotionValue(600), { stiffness: 120, damping: 22 });
  const my = useSpring(useMotionValue(300), { stiffness: 120, damping: 22 });
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${mx}px ${my}px, rgba(255,107,44,0.2), rgba(255,61,119,0.06) 45%, transparent 70%)`;
  const gridMask = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, #000, transparent 75%)`;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  const copy = () => {
    navigator.clipboard?.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      ref={ref}
      id="contact"
      onPointerMove={onMove}
      className="relative z-10 overflow-hidden px-6 pt-16 pb-24 lg:px-12 lg:pt-24 lg:pb-36"
    >
      <m.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <m.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <p className="eyebrow">06 — Contact</p>

        <m.h2
          style={{ opacity: headOpacity }}
          className="display mt-6 text-[clamp(2.9rem,11.5vw,10.5rem)] uppercase"
        >
          <m.span style={{ x: lineA }} className="block">
            Let&apos;s build
          </m.span>
          <m.span style={{ x: lineB }} className="block text-right">
            <span className="text-gradient">something</span> good.
          </m.span>
        </m.h2>

        <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-4">
            <p className="max-w-sm text-[15px] leading-relaxed text-muted sm:text-base">
              Open to front-end and full-stack roles, freelance builds, and
              anything involving AI-powered products. The inbox is always open.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8 lg:justify-self-end">
            <div className="flex flex-wrap items-center gap-4">
              <Magnetic strength={0.18}>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 sm:gap-6"
                >
                  <span className="relative font-display text-[clamp(1.2rem,3.9vw,3.25rem)] font-semibold tracking-[-0.03em]">
                    {site.email}
                    <span className="absolute inset-x-0 -bottom-1 h-px bg-white/25" />
                    <span
                      className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
                      style={{ background: "linear-gradient(90deg,#FFB15C,#FF6B2C,#FF3D77)" }}
                    />
                  </span>
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border border-white/20 transition-colors duration-500 group-hover:border-transparent sm:h-16 sm:w-16">
                    <span
                      className="absolute inset-0 scale-0 rounded-full transition-transform duration-500 ease-out group-hover:scale-100"
                      style={{ background: "linear-gradient(140deg,#FFB15C,#FF6B2C,#FF3D77)" }}
                    />
                    <ArrowUpRight className="relative h-5 w-5 transition-transform duration-500 group-hover:rotate-45 group-hover:text-black sm:h-6 sm:w-6" />
                  </span>
                </a>
              </Magnetic>

              <button
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2.5 text-sm text-white/65 transition-colors hover:border-white/30 hover:text-white"
              >
                <m.span
                  key={copied ? "check" : "copy"}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="grid place-items-center"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                </m.span>
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </Reveal>
        </div>

        <ul className="mt-16 border-t border-white/10 lg:mt-24">
          {links.map(({ label, href, Icon, handle }, i) => (
            <Reveal key={label} delay={i * 0.06}>
              <li>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-between gap-6 overflow-hidden border-b border-white/10 py-6 lg:py-8"
                >
                  <span
                    className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100"
                    style={{ background: "linear-gradient(90deg,rgba(255,177,92,0.14),rgba(255,61,119,0.05))" }}
                  />
                  <span className="relative flex items-center gap-5 transition-transform duration-500 ease-out group-hover:translate-x-4">
                    <Icon size={20} className="text-white/40 transition-colors group-hover:text-accent" />
                    <span className="font-display text-[clamp(1.4rem,3.4vw,2.5rem)] font-semibold tracking-[-0.03em]">
                      {label}
                    </span>
                  </span>
                  <span className="relative flex items-center gap-4 transition-transform duration-500 ease-out group-hover:-translate-x-4">
                    <span className="hidden font-mono text-[11px] tracking-[0.16em] text-white/35 uppercase sm:block">
                      {handle}
                    </span>
                    <ArrowUpRight
                      size={22}
                      className="text-white/30 transition-all duration-500 group-hover:rotate-45 group-hover:text-white"
                    />
                  </span>
                </a>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
