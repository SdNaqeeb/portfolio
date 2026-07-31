"use client";

import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Defers the entire Framer Motion animation bundle out of the initial JS payload.
 * `strict` means only `m.*` components are allowed — using `motion.*` anywhere
 * throws at dev time, which is exactly the guard rail we want, since a single
 * `motion.div` would silently pull the full bundle back in.
 */
const loadFeatures = () =>
  import("framer-motion").then((mod) => mod.domMax);

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
