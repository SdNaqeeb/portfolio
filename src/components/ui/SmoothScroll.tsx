"use client";

import { useEffect, useRef, ReactNode, memo, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";

interface SmoothScrollProps {
  children: ReactNode;
}

// Global Lenis instance
let lenisInstance: Lenis | null = null;

export function getLenis() {
  return lenisInstance;
}

// High-performance smooth scroll using Lenis + GSAP
const SmoothScroll = memo(function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafIdRef = useRef<number>();

  useEffect(() => {
    // Initialize Lenis with optimized settings
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenisInstance = lenis;

    // Sync Lenis with GSAP ticker for better performance
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Handle anchor links smoothly
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');

      if (anchor) {
        e.preventDefault();
        const href = anchor.getAttribute("href");
        if (href && href !== "#") {
          const targetElement = document.querySelector(href);
          if (targetElement) {
            lenis.scrollTo(targetElement, {
              offset: -80,
              duration: 1.2,
            });
          }
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    // Pause Lenis on wheel events within modals/overlays
    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-lenis-prevent]")) {
        e.stopPropagation();
      }
    };

    document.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      lenis.destroy();
      lenisInstance = null;
      document.removeEventListener("click", handleAnchorClick);
      document.removeEventListener("wheel", handleWheel);
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  return <>{children}</>;
});

export default SmoothScroll;

// Scroll progress hook
export function useScrollProgress() {
  const scrollRef = useRef({ progress: 0, velocity: 0, direction: 0 });

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;

    const handleScroll = ({
      progress,
      velocity,
      direction,
    }: {
      progress: number;
      velocity: number;
      direction: number;
    }) => {
      scrollRef.current = { progress, velocity, direction };
    };

    lenis.on("scroll", handleScroll);
    return () => lenis.off("scroll", handleScroll);
  }, []);

  return scrollRef;
}

// Parallax scroll effect
export const ParallaxScroll = memo(function ParallaxScroll({
  children,
  speed = 0.5,
  className = "",
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const lenis = getLenis();
    if (!lenis) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const scrolled = window.scrollY;
      const elementTop = rect.top + scrolled;
      const offset = (scrolled - elementTop) * speed;

      element.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    lenis.on("scroll", handleScroll);
    return () => lenis.off("scroll", handleScroll);
  }, [speed]);

  return (
    <div ref={elementRef} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
});

// Scroll-triggered section
export const ScrollSection = memo(function ScrollSection({
  children,
  className = "",
  id,
  onEnter,
  onLeave,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  onEnter?: () => void;
  onLeave?: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add("in-view");
            onEnter?.();
          } else {
            section.classList.remove("in-view");
            onLeave?.();
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "-10% 0px -10% 0px",
      }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [onEnter, onLeave]);

  return (
    <section ref={sectionRef} id={id} className={`scroll-section ${className}`}>
      {children}
    </section>
  );
});

// Scroll to top function
export function scrollToTop() {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.5 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Scroll to element function
export function scrollToElement(selector: string, offset = -80) {
  const lenis = getLenis();
  const element = document.querySelector(selector);

  if (element && lenis) {
    lenis.scrollTo(element, { offset, duration: 1.2 });
  } else if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}
