"use client";

import { m, useInView } from "framer-motion";
import { useRef, type ReactNode, type ElementType } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: 32, y: 0 },
  right: { x: -32, y: 0 },
  none: { x: 0, y: 0 },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: Direction;
  blur?: boolean;
  once?: boolean;
  amount?: number;
  as?: ElementType;
};

/**
 * The single scroll-reveal primitive used across the whole site.
 * Every animated entrance goes through here so timing and easing stay consistent.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.7,
  direction = "up",
  blur = true,
  once = true,
  amount = 0.25,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount });
  const { x, y } = offset[direction];
  const MotionTag = m[as as keyof typeof m] as typeof m.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, x, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
      animate={
        inView
          ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }
          : { opacity: 0, x, y, filter: blur ? "blur(8px)" : "blur(0px)" }
      }
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
