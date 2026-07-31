"use client";

import dynamic from "next/dynamic";
import { m, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import Nav from "@/components/Nav";
import SmoothScroll from "@/components/motion/SmoothScroll";

/** The palette is a meaningful chunk of JS — it only loads once it's needed. */
const CommandPalette = dynamic(() => import("@/components/CommandPalette"), {
  ssr: false,
});

export default function Shell() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  const openPalette = useCallback(() => {
    setMounted(true);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMounted(true);
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <SmoothScroll />

      {/* Scroll progress hairline */}
      <m.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left"
      >
        <div
          className="h-full w-full"
          style={{ background: "linear-gradient(90deg,#5EE7FF,#7C5CFF,#F472B6)" }}
        />
      </m.div>

      <Nav onOpenPalette={openPalette} />

      {mounted && (
        <CommandPalette open={open} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
