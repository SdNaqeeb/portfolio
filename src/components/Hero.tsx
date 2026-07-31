"use client";

import { useEffect, useRef, useState, memo, useCallback } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown, Github, Linkedin, Mail, Download, Crosshair, Target } from "lucide-react";
import { Profile3D, FloatingTechBadge } from "./ui/Profile3D";
import { MagneticWrapper } from "./ui/MagneticWrapper";
import { LetterReveal } from "./ui/TextAnimations";

const socialLinks = [
  { icon: Github, href: "https://github.com/syednaqeeb", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/syednaqeeb", label: "LinkedIn" },
  { icon: Mail, href: "mailto:syed.naqeeb@example.com", label: "Email" },
];

const techStack = ["React", "Node.js", "MongoDB", "TypeScript"];

// Valorant agent roles for typing animation
const valorantRoles = [
  "Full-Stack Developer",
  2000,
  "// DUELIST",
  1500,
  "React.js Expert",
  2000,
  "// INITIATOR",
  1500,
  "MERN Stack Specialist",
  2000,
  "// CONTROLLER",
  1500,
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Optimized mouse tracking with throttling
  useEffect(() => {
    let rafId: number;
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Only update if position changed significantly (throttle updates)
      if (Math.abs(e.clientX - lastX) > 5 || Math.abs(e.clientY - lastY) > 5) {
        lastX = e.clientX;
        lastY = e.clientY;

        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          setMousePosition({ x: e.clientX, y: e.clientY });
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Optimized Valorant-style background - CSS animations for performance */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated grid with Valorant styling */}
        <div className="absolute inset-0 animated-grid opacity-20" />

        {/* CSS-based radial gradient following mouse - GPU accelerated */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-150 ease-out"
          style={{
            background: `radial-gradient(500px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 70, 85, 0.12), transparent 40%)`,
          }}
        />

        {/* CSS animated gradient orbs - much lighter than Framer Motion */}
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-15 blur-[80px] animate-pulse-slow"
          style={{
            left: "10%",
            top: "20%",
            background: "radial-gradient(circle, #ff4655 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute w-[300px] h-[300px] rounded-full opacity-10 blur-[60px] animate-pulse-slow"
          style={{
            right: "15%",
            bottom: "25%",
            background: "radial-gradient(circle, #0ff 0%, transparent 70%)",
            animationDelay: "2s",
          }}
        />

        {/* CSS-only particles - no JS animation overhead */}
        <div className="hero-particles" />

        {/* CSS scan line - hardware accelerated */}
        <div className="scan-line" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Valorant-style status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-4 py-2 mb-6 border border-primary/30 bg-primary/5 backdrop-blur-sm"
              style={{
                clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                Agent Online
              </span>
              <Crosshair className="w-3 h-3 text-primary" />
            </motion.div>

            {/* Main heading with Valorant style */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4"
            >
              <span className="text-text-muted text-lg sm:text-xl block mb-2 font-normal tracking-wider">
                // WELCOME TO MY DOMAIN
              </span>
              <span className="relative">
                <span className="valorant-text">
                  <LetterReveal delay={0.5}>SYED NAQEEB</LetterReveal>
                </span>
                {/* Animated underline - Valorant style */}
                <motion.span
                  className="absolute -bottom-2 left-0 h-[3px]"
                  style={{
                    background: "linear-gradient(90deg, #ff4655, transparent)",
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
                />
              </span>
            </motion.h1>

            {/* Typing animation with Valorant roles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl lg:text-3xl mb-6 h-12 font-mono"
            >
              <TypeAnimation
                sequence={valorantRoles}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-accent"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-text-muted mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Elite developer specializing in{" "}
              <span className="text-primary font-semibold">high-performance</span> web applications.
              Precision-crafted code. Zero compromises.{" "}
              <span className="text-accent font-semibold">Victory guaranteed.</span>
            </motion.p>

            {/* Valorant-style CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="valorant-btn valorant-btn-primary flex items-center gap-3"
                data-cursor="button"
              >
                <Target className="w-4 h-4" />
                Lock In
              </motion.a>
              <motion.a
                href="/resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="valorant-btn flex items-center gap-3"
                data-cursor="button"
              >
                <Download className="w-4 h-4" />
                Download Intel
              </motion.a>
            </motion.div>

            {/* Social Links with Valorant styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {socialLinks.map((link, index) => (
                <MagneticWrapper key={link.label} strength={0.4}>
                  <motion.a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="relative p-3 border border-primary/30 bg-primary/5 backdrop-blur-sm group overflow-hidden hover:border-primary hover:bg-primary/10 transition-all duration-300"
                    style={{
                      clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                    }}
                    aria-label={link.label}
                    data-cursor="link"
                  >
                    <link.icon className="relative w-5 h-5 text-text-muted group-hover:text-primary transition-colors" />

                    {/* Corner accent on hover */}
                    <motion.span
                      className="absolute top-0 left-0 w-2 h-2 border-l border-t border-primary"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    />
                    <motion.span
                      className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-primary"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    />
                  </motion.a>
                </MagneticWrapper>
              ))}
            </motion.div>
          </motion.div>

          {/* 3D Profile Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* 3D Interactive Profile */}
              <Profile3D className="w-full h-full" />

              {/* Floating Tech Badges with orbital animation */}
              {techStack.map((tech, index) => (
                <FloatingTechBadge key={tech} tech={tech} index={index} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Valorant-style Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            className="flex flex-col items-center gap-3 text-text-muted hover:text-primary transition-colors group"
            data-cursor="link"
          >
            <span className="text-xs font-bold tracking-[0.3em] uppercase">Advance</span>

            {/* Valorant-style scroll indicator */}
            <div className="relative w-6 h-10 border-2 border-current rounded-full flex justify-center">
              <motion.div
                className="w-1.5 h-3 bg-primary rounded-full mt-2"
                animate={{ y: [0, 12, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>

            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </motion.a>
        </motion.div>
      </div>

      {/* Valorant-style corner decorations */}
      <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-primary/30" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-primary/30" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-primary/30" />
    </section>
  );
}
