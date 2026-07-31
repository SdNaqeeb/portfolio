"use client";

import { useEffect, useRef, useCallback, memo } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

// FAANG-level page transition overlay
const PageTransitions = memo(function PageTransitions() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  const animateIn = useCallback(() => {
    if (!overlayRef.current) return;

    const tl = gsap.timeline();

    // Valorant-style wipe in
    tl.set(overlayRef.current, { display: "flex" })
      .fromTo(
        overlayRef.current,
        { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 0.5,
          ease: "power4.inOut",
        }
      )
      .fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.3, ease: "power2.out" },
        "-=0.2"
      )
      .fromTo(
        textRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" },
        "-=0.2"
      );

    return tl;
  }, []);

  const animateOut = useCallback(() => {
    if (!overlayRef.current) return;

    const tl = gsap.timeline();

    tl.to(textRef.current, { opacity: 0, y: -20, duration: 0.2, ease: "power2.in" })
      .to(
        overlayRef.current,
        {
          clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
          duration: 0.5,
          ease: "power4.inOut",
        },
        "-=0.1"
      )
      .set(overlayRef.current, { display: "none" })
      .set(overlayRef.current, {
        clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
      });

    return tl;
  }, []);

  useEffect(() => {
    // Skip animation on first render
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timeline = gsap.timeline();
    timeline.add(animateIn());
    timeline.add(animateOut(), "+=0.3");

    return () => {
      timeline.kill();
    };
  }, [pathname, animateIn, animateOut]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[10000] bg-[#0a0e13] hidden items-center justify-center"
      style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
    >
      {/* Valorant-style grid background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 70, 85, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 70, 85, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative flex flex-col items-center gap-6">
        {/* Logo / Icon */}
        <svg className="w-16 h-16 text-[#ff4655]" viewBox="0 0 100 100" fill="none">
          <path
            d="M 50 10 L 20 90 L 35 90 L 50 50 L 65 90 L 80 90 L 50 10"
            fill="currentColor"
          />
        </svg>

        {/* Loading text */}
        <div ref={textRef} className="text-center">
          <p className="text-xs font-bold tracking-[0.4em] text-[#ff4655] uppercase mb-2">
            Loading
          </p>
          <p className="text-2xl font-bold text-white tracking-wider">
            SYED NAQEEB
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-48 h-[2px] bg-white/10 overflow-hidden">
          <div
            ref={progressRef}
            className="h-full bg-gradient-to-r from-[#ff4655] to-[#0ff] origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-12 h-12 border-l-2 border-t-2 border-[#ff4655]/50" />
      <div className="absolute top-8 right-8 w-12 h-12 border-r-2 border-t-2 border-[#ff4655]/50" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-l-2 border-b-2 border-[#ff4655]/50" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-r-2 border-b-2 border-[#ff4655]/50" />
    </div>
  );
});

export default PageTransitions;

// Section transition wrapper for scroll-based animations
export const SectionTransition = memo(function SectionTransition({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // GSAP ScrollTrigger-like behavior with IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              section,
              {
                opacity: 0,
                y: 60,
                scale: 0.98,
              },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                delay: delay,
                ease: "power3.out",
              }
            );
            observer.unobserve(section);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "-50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={sectionRef} className={`opacity-0 ${className}`}>
      {children}
    </div>
  );
});

// Stagger animation for list items
export const StaggerContainer = memo(function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = container.children;
            gsap.fromTo(
              children,
              {
                opacity: 0,
                y: 40,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: staggerDelay,
                ease: "power3.out",
              }
            );
            observer.unobserve(container);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "-30px 0px",
      }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [staggerDelay]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
});

// Reveal animation for text
export const TextReveal = memo(function TextReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              text,
              {
                opacity: 0,
                y: 30,
                clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
              },
              {
                opacity: 1,
                y: 0,
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                duration: 0.8,
                delay: delay,
                ease: "power3.out",
              }
            );
            observer.unobserve(text);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(text);

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={textRef} className={`opacity-0 ${className}`}>
      {children}
    </div>
  );
});
