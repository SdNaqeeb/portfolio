"use client";

import { useRef, useState, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface ValorantCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  enableTilt?: boolean;
  enableGlow?: boolean;
  enableCorners?: boolean;
  enableScanLine?: boolean;
}

export default function ValorantCard({
  children,
  className = "",
  glowColor = "#ff4655",
  enableTilt = true,
  enableGlow = true,
  enableCorners = true,
  enableScanLine = false,
}: ValorantCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position for 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring animation
  const springConfig = { damping: 30, stiffness: 300 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  // Glow position
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), springConfig);
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !enableTilt) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`valorant-card relative rounded-lg p-6 ${className}`}
      style={{
        transformStyle: "preserve-3d",
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      data-cursor="card"
    >
      {/* Dynamic glow effect following cursor */}
      {enableGlow && (
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${glowX}% ${glowY}%, ${glowColor}20 0%, transparent 50%)`,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Corner brackets */}
      {enableCorners && (
        <>
          <CornerBracket position="top-left" isHovered={isHovered} color={glowColor} />
          <CornerBracket position="top-right" isHovered={isHovered} color={glowColor} />
          <CornerBracket position="bottom-left" isHovered={isHovered} color={glowColor} />
          <CornerBracket position="bottom-right" isHovered={isHovered} color={glowColor} />
        </>
      )}

      {/* Scan line effect */}
      {enableScanLine && isHovered && (
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="absolute left-0 w-full h-[50%]"
            style={{
              background: `linear-gradient(180deg, transparent, ${glowColor}10, transparent)`,
            }}
            animate={{
              top: ["-50%", "150%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>
      )}

      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-lg"
        style={{
          background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Content with preserved 3D */}
      <div style={{ transform: "translateZ(20px)" }}>{children}</div>

      {/* Bottom glow line on hover */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[1px] rounded-full"
        style={{
          background: glowColor,
          boxShadow: `0 0 10px ${glowColor}, 0 0 20px ${glowColor}`,
        }}
        initial={{ width: 0, opacity: 0 }}
        animate={{
          width: isHovered ? "60%" : 0,
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

// Corner bracket component
function CornerBracket({
  position,
  isHovered,
  color,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  isHovered: boolean;
  color: string;
}) {
  const positionClasses = {
    "top-left": "-top-1 -left-1",
    "top-right": "-top-1 -right-1 rotate-90",
    "bottom-left": "-bottom-1 -left-1 -rotate-90",
    "bottom-right": "-bottom-1 -right-1 rotate-180",
  };

  return (
    <motion.svg
      className={`absolute w-4 h-4 ${positionClasses[position]} pointer-events-none`}
      viewBox="0 0 16 16"
      fill="none"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: isHovered ? 1 : 0,
        scale: isHovered ? 1 : 0.5,
      }}
      transition={{ duration: 0.2 }}
    >
      <path
        d="M 1 12 L 1 1 L 12 1"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="square"
      />
    </motion.svg>
  );
}

// Valorant-style skill card
export function ValorantSkillCard({
  name,
  level,
  icon,
  description,
}: {
  name: string;
  level: number;
  icon: ReactNode;
  description?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="valorant-card relative rounded-lg p-4 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.05, y: -5 }}
      data-cursor="card"
    >
      {/* Icon */}
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">{icon}</div>
        <div>
          <h4 className="font-bold text-foreground">{name}</h4>
          {description && (
            <p className="text-xs text-text-muted">{description}</p>
          )}
        </div>
      </div>

      {/* Skill bar */}
      <div className="relative h-1 bg-primary/10 rounded-full overflow-hidden">
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, var(--primary), var(--accent))",
          }}
          initial={{ width: 0 }}
          animate={{ width: isHovered ? `${level}%` : `${level * 0.8}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        <motion.div
          className="absolute right-0 top-0 h-full w-1 rounded-full bg-primary"
          style={{
            boxShadow: isHovered
              ? "0 0 10px var(--primary), 0 0 20px var(--primary)"
              : "none",
          }}
          animate={{
            left: isHovered ? `${level}%` : `${level * 0.8}%`,
          }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Level indicator */}
      <motion.div
        className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center"
        initial={{ scale: 0 }}
        animate={{ scale: isHovered ? 1 : 0 }}
        transition={{ type: "spring", damping: 15 }}
      >
        <span className="text-xs font-bold text-primary">{level}%</span>
      </motion.div>
    </motion.div>
  );
}

// Valorant-style project card
export function ValorantProjectCard({
  title,
  description,
  image,
  tags,
  link,
}: {
  title: string;
  description: string;
  image?: string;
  tags: string[];
  link?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="valorant-card relative rounded-lg overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -10 }}
      data-cursor="card"
    >
      {/* Image */}
      {image && (
        <div className="relative h-48 overflow-hidden">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            animate={{
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.4 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card-bg-solid to-transparent" />

          {/* Overlay on hover */}
          <motion.div
            className="absolute inset-0 bg-primary/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
          />
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-text-muted text-sm mb-4 line-clamp-2">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Link button */}
        {link && (
          <motion.a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="valorant-btn text-sm inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Project
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.a>
        )}
      </div>

      {/* Corner accents */}
      <motion.div
        className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-primary"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
      />
      <motion.div
        className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-primary"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
      />
      <motion.div
        className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-primary"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
      />
      <motion.div
        className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-primary"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
      />
    </motion.div>
  );
}
