"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedBorderProps {
  children: ReactNode;
  className?: string;
  borderWidth?: number;
  duration?: number;
  gradient?: string;
}

export function AnimatedBorder({
  children,
  className = "",
  borderWidth = 2,
  duration = 3,
  gradient = "from-primary via-accent to-primary",
}: AnimatedBorderProps) {
  return (
    <div className={`relative group ${className}`}>
      {/* Animated gradient border */}
      <div
        className="absolute -inset-[1px] rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
        style={{ padding: borderWidth }}
      >
        <motion.div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${gradient}`}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundSize: "200% 200%",
          }}
        />
      </div>

      {/* Glow effect */}
      <motion.div
        className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, var(--primary), var(--accent))`,
        }}
      />

      {/* Content */}
      <div className="relative bg-card-bg-solid rounded-2xl">{children}</div>
    </div>
  );
}

export function GlowingBorder({
  children,
  className = "",
  glowColor = "var(--primary)",
  intensity = 20,
}: {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  intensity?: number;
}) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover="hover"
      initial="rest"
    >
      {/* Glow layer */}
      <motion.div
        className="absolute -inset-0.5 rounded-2xl opacity-0"
        style={{
          background: glowColor,
          filter: `blur(${intensity}px)`,
        }}
        variants={{
          rest: { opacity: 0 },
          hover: { opacity: 0.6 },
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Border */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          border: `2px solid transparent`,
          background: `linear-gradient(var(--card-bg-solid), var(--card-bg-solid)) padding-box,
                       linear-gradient(135deg, var(--primary), var(--accent)) border-box`,
        }}
        variants={{
          rest: { opacity: 0.3 },
          hover: { opacity: 1 },
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Content */}
      <div className="relative bg-card-bg-solid rounded-2xl">{children}</div>
    </motion.div>
  );
}

export function SpotlightBorder({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl ${className}`}
      initial="rest"
      whileHover="hover"
    >
      {/* Spotlight effect that follows mouse */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
                       rgba(var(--primary-rgb, 99, 102, 241), 0.15),
                       transparent 40%)`,
        }}
        variants={{
          rest: { opacity: 0 },
          hover: { opacity: 1 },
        }}
      />

      {/* Border glow */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          border: "1px solid var(--glass-border)",
        }}
      />

      <div className="relative bg-card-bg-solid rounded-2xl">{children}</div>
    </motion.div>
  );
}
