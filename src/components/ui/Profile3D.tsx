"use client";

import { useRef, useEffect, useState, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Profile3DProps {
  className?: string;
}

export function Profile3D({ className = "" }: Profile3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [25, -25]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-25, 25]), springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const x = (e.clientX - centerX) / rect.width;
    const y = (e.clientY - centerY) / rect.height;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "linear-gradient(135deg, var(--primary), var(--accent))",
          filter: "blur(60px)",
        }}
        animate={{
          opacity: isHovered ? 0.6 : 0.3,
          scale: isHovered ? 1.2 : 1,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Orbiting Rings */}
      <motion.div
        className="absolute inset-0"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border-2 border-primary/20"
            style={{
              transform: `rotateX(${60 + i * 15}deg) rotateZ(${i * 30}deg)`,
            }}
            animate={{ rotateZ: [0, 360] }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </motion.div>

      {/* Main 3D Container */}
      <motion.div
        className="relative w-full h-full"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Back layer - Shadow */}
        <motion.div
          className="absolute inset-4 rounded-full bg-black/30"
          style={{
            transform: "translateZ(-40px)",
            filter: "blur(20px)",
          }}
        />

        {/* Middle layer - Gradient ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "conic-gradient(from 0deg, var(--primary), var(--accent), var(--primary))",
            transform: "translateZ(-20px)",
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />

        {/* Main profile container */}
        <motion.div
          className="absolute inset-2 rounded-full glass-card overflow-hidden"
          style={{ transform: "translateZ(0px)" }}
        >
          {/* Animated gradient background */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(-45deg, var(--primary), var(--accent), var(--primary-light), var(--accent))",
              backgroundSize: "400% 400%",
            }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          {/* Glass overlay */}
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />

          {/* Initials */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="relative"
              style={{ transform: "translateZ(60px)" }}
            >
              <motion.span
                className="text-7xl sm:text-8xl lg:text-9xl font-black gradient-text"
                animate={{
                  textShadow: isHovered
                    ? [
                        "0 0 20px rgba(99, 102, 241, 0.5)",
                        "0 0 40px rgba(99, 102, 241, 0.8)",
                        "0 0 20px rgba(99, 102, 241, 0.5)",
                      ]
                    : "none",
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                SN
              </motion.span>
            </motion.div>
          </div>

          {/* Decorative particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-primary"
              style={{
                left: `${20 + i * 12}%`,
                top: `${10 + (i % 3) * 30}%`,
                transform: `translateZ(${20 + i * 10}px)`,
              }}
              animate={{
                y: [-10, 10, -10],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>

        {/* Front floating elements */}
        <motion.div
          className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold shadow-lg"
          style={{ transform: "translateZ(80px)" }}
          animate={{
            y: [-5, 5, -5],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span className="text-xs">DEV</span>
        </motion.div>

        <motion.div
          className="absolute -bottom-2 -left-2 w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white shadow-lg"
          style={{ transform: "translateZ(60px)" }}
          animate={{
            y: [5, -5, 5],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
        >
          <span className="text-lg">+</span>
        </motion.div>
      </motion.div>

      {/* Floating code snippets */}
      <motion.div
        className="absolute -right-16 top-1/4 glass-card px-3 py-2 rounded-lg text-xs font-mono"
        style={{ transform: "translateZ(40px)" }}
        animate={{ y: [-10, 10, -10], x: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <span className="text-primary">&lt;</span>
        <span className="text-accent">Code</span>
        <span className="text-primary">/&gt;</span>
      </motion.div>

      <motion.div
        className="absolute -left-12 bottom-1/4 glass-card px-3 py-2 rounded-lg text-xs font-mono"
        style={{ transform: "translateZ(30px)" }}
        animate={{ y: [10, -10, 10], x: [0, -5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
      >
        <span className="text-success">const</span>
        <span className="text-foreground"> dev</span>
        <span className="text-primary"> = </span>
        <span className="text-accent">true</span>
      </motion.div>
    </motion.div>
  );
}

export function FloatingTechBadge({
  tech,
  index,
  className = "",
}: {
  tech: string;
  index: number;
  className?: string;
}) {
  const angle = (index * 360) / 4 + 45;
  const radius = 140;
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;

  return (
    <motion.div
      className={`absolute glass-card px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${className}`}
      style={{
        left: "50%",
        top: "50%",
        transform: `translate(${x - 50}px, ${y - 20}px)`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [-5, 5, -5],
      }}
      transition={{
        opacity: { delay: 0.5 + index * 0.1 },
        scale: { delay: 0.5 + index * 0.1, type: "spring" },
        y: { duration: 2 + index * 0.3, repeat: Infinity, delay: index * 0.2 },
      }}
      whileHover={{ scale: 1.1, zIndex: 10 }}
    >
      <span className="gradient-text">{tech}</span>
    </motion.div>
  );
}
