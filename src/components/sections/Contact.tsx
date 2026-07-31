"use client";

import { m } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Youtube } from "lucide-react";
import { site, socials } from "@/lib/site";
import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";

const links = [
  { label: "GitHub", href: socials.github, Icon: Github, handle: "@SdNaqeeb" },
  { label: "LinkedIn", href: socials.linkedin, Icon: Linkedin, handle: "Syed Naqeeb" },
  { label: "YouTube", href: socials.youtube, Icon: Youtube, handle: "Channel" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden px-6 py-28 lg:px-12 lg:py-44"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] opacity-70"
        style={{
          background:
            "radial-gradient(900px circle at 50% 100%, rgba(94,231,255,0.09), transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="eyebrow">06 — Contact</p>
        </Reveal>

        <h2 className="display mt-6 text-[clamp(2.5rem,8vw,6rem)]">
          <SplitText text="Let's build" className="block" />
          <SplitText
            text="something good."
            className="block text-gradient"
            delay={0.12}
          />
        </h2>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-lg text-[15px] leading-relaxed text-muted sm:text-base">
            Open to front-end and full-stack roles, freelance builds, and
            anything involving AI-powered products. The inbox is always open.
          </p>
        </Reveal>

        {/* Email — the primary action */}
        <Reveal delay={0.28}>
          <div className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${site.email}`}
              className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.02] sm:w-auto"
            >
              <span
                className="absolute inset-0 -translate-x-full transition-transform duration-500 group-hover:translate-x-0"
                style={{ background: "linear-gradient(100deg,#5EE7FF,#7C5CFF)" }}
              />
              <Mail size={16} className="relative" />
              <span className="relative">{site.email}</span>
            </a>

            <button
              onClick={copy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 px-6 py-4 text-sm font-medium text-white/70 transition-colors hover:border-white/25 hover:bg-white/[0.04] hover:text-white sm:w-auto"
            >
              <m.span
                key={copied ? "check" : "copy"}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="grid place-items-center"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </m.span>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </Reveal>

        {/* Social links */}
        <Reveal delay={0.36}>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05] sm:grid-cols-3">
            {links.map(({ label, href, Icon, handle }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 bg-[#0B0D13] px-5 py-5 transition-colors hover:bg-[#101319]"
              >
                <span className="flex items-center gap-3">
                  <Icon size={17} className="text-white/40 transition-colors group-hover:text-white" />
                  <span className="text-left">
                    <span className="block text-sm text-white/80">{label}</span>
                    <span className="block font-mono text-[10px] text-white/30">
                      {handle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-white/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
