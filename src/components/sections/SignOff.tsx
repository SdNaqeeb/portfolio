"use client";

import {
  m,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";
import { site } from "@/lib/site";
import LocalTime from "@/components/fx/LocalTime";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * A line of giant type that drifts sideways on its own, then speeds up, leans
 * and reverses with the speed and direction of your scrolling.
 */
function VelocityRow({
  text,
  baseVelocity,
  outline,
}: {
  text: string;
  baseVelocity: number;
  outline?: boolean;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(velocity, [-2500, 2500], [14, -14]);
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    const step = direction.current * baseVelocity * (Math.min(delta, 60) / 1000);
    baseX.set(baseX.get() + step + step * Math.abs(b));
  });

  return (
    <div className="overflow-hidden">
      <m.div style={{ x, skewX }} className="flex w-max whitespace-nowrap will-change-transform">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="display pr-[0.35em] text-[clamp(4rem,15vw,13rem)] leading-[1.02] uppercase"
            style={
              outline
                ? { color: "transparent", WebkitTextStroke: "1.5px rgba(255,255,255,0.28)" }
                : undefined
            }
          >
            {text}
          </span>
        ))}
      </m.div>
    </div>
  );
}

export default function SignOff() {
  return (
    <section aria-hidden className="relative z-10 py-20 lg:py-28">
      <div className="mx-auto mb-8 flex max-w-7xl items-center justify-between px-6 font-mono text-[11px] tracking-[0.18em] text-white/35 uppercase lg:px-12">
        <span>Based in {site.location}</span>
        <LocalTime />
      </div>
      <VelocityRow text="Let's talk —" baseVelocity={-2.2} />
      <VelocityRow text="Open to work ✦" baseVelocity={2.2} outline />
    </section>
  );
}
