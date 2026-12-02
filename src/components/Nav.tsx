"use client";

import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Command } from "lucide-react";
import { nav, site } from "@/lib/site";

/**
 * A floating capsule centred at the top of the screen. It tucks away while you
 * scroll down (so the pinned scenes get the whole screen) and drops back in
 * the moment you scroll up.
 */
export default function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string>("");
  const last = useRef(0);

  useMotionValueEvent(scrollY, "change", (v) => {
    const delta = v - last.current;
    if (Math.abs(delta) < 6) return;
    setHidden(delta > 0 && v > 320);
    last.current = v;
  });

  // One observer for every section — cheaper than one per component.
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <m.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -90 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4"
    >
      <nav className="pointer-events-auto relative flex items-center gap-1 rounded-full border border-white/[0.09] bg-[#141110]/75 p-1.5 shadow-[0_12px_48px_-12px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
        <a
          href="#top"
          aria-label={`${site.name} — back to top`}
          className="group relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-fg text-[12px] font-bold text-black"
        >
          <span
            className="absolute inset-0 translate-y-full transition-transform duration-500 group-hover:translate-y-0"
            style={{ background: "linear-gradient(140deg,#FFB15C,#FF6B2C,#FF3D77)" }}
          />
          <span className="relative">{site.initials}</span>
        </a>

        <div className="hidden items-center md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                active === item.id ? "text-white" : "text-white/50 hover:text-white/85"
              }`}
            >
              {active === item.id && (
                <m.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </a>
          ))}
        </div>

        <span className="mx-1 hidden h-5 w-px bg-white/10 md:block" />

        <a
          href="#contact"
          className="flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <span className="relative flex h-2 w-2">
            <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {site.available ? "Available" : "Contact"}
        </a>

        <button
          onClick={onOpenPalette}
          aria-label="Open command palette"
          className="flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-white/55 transition-colors hover:border-white/25 hover:text-white"
        >
          <Command size={13} />
          <kbd className="font-mono text-[10px]">K</kbd>
        </button>
      </nav>
    </m.header>
  );
}
