"use client";

import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  direction?: "up" | "down";
}

export function ParallaxSection({
  children,
  className = "",
  speed = 0.5,
  direction = "up",
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const factor = direction === "up" ? -1 : 1;
  const y = useTransform(scrollYProgress, [0, 1], [100 * speed * factor, -100 * speed * factor]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <motion.div ref={ref} className={className} style={{ y: smoothY }}>
      {children}
    </motion.div>
  );
}

export function ParallaxBackground({
  children,
  className = "",
  layers = 3,
}: {
  children?: ReactNode;
  className?: string;
  layers?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={ref} className={`relative ${className}`}>
      {Array.from({ length: layers }).map((_, i) => {
        const speed = (i + 1) * 0.1;
        const y = useTransform(scrollYProgress, [0, 1], [50 * speed, -50 * speed]);
        const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

        return (
          <motion.div
            key={i}
            className="absolute inset-0 pointer-events-none"
            style={{ y, opacity }}
          >
            <div
              className={`absolute rounded-full blur-3xl`}
              style={{
                width: `${200 + i * 100}px`,
                height: `${200 + i * 100}px`,
                left: `${20 + i * 25}%`,
                top: `${10 + i * 20}%`,
                background: `radial-gradient(circle, var(--primary) 0%, transparent 70%)`,
                opacity: 0.1 + i * 0.05,
              }}
            />
          </motion.div>
        );
      })}
      {children}
    </div>
  );
}

export function ScrollFadeIn({
  children,
  className = "",
  threshold = 0.2,
}: {
  children: ReactNode;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, threshold, 1], [0, 1, 1]);
  const y = useTransform(scrollYProgress, [0, threshold, 1], [100, 0, 0]);
  const scale = useTransform(scrollYProgress, [0, threshold, 1], [0.8, 1, 1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ opacity, y, scale }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRotate3D({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-10, 0, 10]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </motion.div>
  );
}

export function HorizontalScrollSection({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={ref} className={`relative h-[300vh] ${className}`}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div className="flex gap-8" style={{ x }}>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
