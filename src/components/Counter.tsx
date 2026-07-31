"use client";

import { m, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Counter({
  to,
  decimals = 0,
  suffix = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const value = useMotionValue(0);
  const spring = useSpring(value, { stiffness: 60, damping: 20 });
  const text = useTransform(spring, (v) => v.toFixed(decimals) + suffix);

  useEffect(() => {
    if (inView) value.set(to);
  }, [inView, to, value]);

  return (
    <span ref={ref}>
      <m.span>{text}</m.span>
    </span>
  );
}
