"use client";

import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { Command } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { scrollY } = useScroll();
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState<string>("");

  useMotionValueEvent(scrollY, "change", (v) => setStuck(v > 40));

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
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <m.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          stuck
            ? "glass shadow-[0_8px_40px_-12px_rgba(0,0,0,0.9)]"
            : "border border-transparent"
        }`}
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="Back to top"
        >
          <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-lg bg-white text-[13px] font-bold text-black">
            <span
              className="absolute inset-0 translate-y-full transition-transform duration-400 group-hover:translate-y-0"
              style={{ background: "linear-gradient(120deg,#5EE7FF,#7C5CFF)" }}
            />
            <span className="relative">{site.initials}</span>
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.2em] text-white/45 uppercase sm:block">
            {site.name}
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-300 ${
                active === item.id
                  ? "text-white"
                  : "text-white/45 hover:text-white/80"
              }`}
            >
              {active === item.id && (
                <m.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-lg bg-white/[0.07]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </a>
          ))}
        </div>

        <button
          onClick={onOpenPalette}
          className="group flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] py-1.5 pr-2 pl-3 text-[12px] text-white/45 transition-colors hover:border-white/20 hover:text-white/80"
          aria-label="Open command palette"
        >
          <Command size={13} />
          <span className="hidden sm:inline">Menu</span>
          <kbd className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-white/40">
            ⌘K
          </kbd>
        </button>
      </nav>
    </m.header>
  );
}
