"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.1,
            filter: "blur(10px)",
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Animated background gradient orbs */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full blur-3xl"
                style={{
                  width: 200 + i * 50,
                  height: 200 + i * 50,
                  background: `linear-gradient(135deg, var(--primary), var(--accent))`,
                  opacity: 0.1,
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 3) * 20}%`,
                }}
                animate={{
                  x: [0, 30, 0],
                  y: [0, -30, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>

          {/* 3D Logo Animation */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotateY: -180 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="mb-12 relative"
            style={{ perspective: 1000 }}
          >
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 blur-2xl"
              style={{
                background: "linear-gradient(135deg, var(--primary), var(--accent))",
              }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Orbiting rings */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 border-2 border-primary/20 rounded-full"
                style={{
                  transform: `rotateX(${60 + i * 20}deg) rotateY(${i * 30}deg)`,
                }}
                animate={{ rotateZ: [0, 360] }}
                transition={{
                  duration: 4 + i * 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}

            <motion.div
              className="relative"
              animate={{
                rotateY: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <span className="text-7xl sm:text-8xl font-black gradient-text relative z-10">
                SN
              </span>
            </motion.div>
          </motion.div>

          {/* Modern Progress Bar */}
          <div className="relative w-72">
            {/* Background track */}
            <div className="h-1.5 bg-border/30 rounded-full overflow-hidden backdrop-blur-sm">
              {/* Animated shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />

              {/* Progress fill */}
              <motion.div
                className="h-full bg-gradient-to-r from-primary via-accent to-primary rounded-full relative"
                style={{ backgroundSize: "200% 100%" }}
                initial={{ width: 0 }}
                animate={{
                  width: `${Math.min(progress, 100)}%`,
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  width: { duration: 0.3 },
                  backgroundPosition: { duration: 2, repeat: Infinity },
                }}
              >
                {/* Glowing tip */}
                <motion.div
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full"
                  animate={{
                    boxShadow: [
                      "0 0 10px var(--primary)",
                      "0 0 20px var(--primary)",
                      "0 0 10px var(--primary)",
                    ],
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </motion.div>
            </div>

            {/* Progress percentage */}
            <motion.div
              className="flex justify-between items-center mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-xs text-text-muted">Loading</span>
              <motion.span
                className="text-sm font-medium gradient-text"
                key={Math.floor(progress)}
              >
                {Math.min(Math.floor(progress), 100)}%
              </motion.span>
            </motion.div>
          </div>

          {/* Animated loading dots */}
          <motion.div
            className="flex gap-2 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-primary"
                animate={{
                  y: [-4, 4, -4],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
