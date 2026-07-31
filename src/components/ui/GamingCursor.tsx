"use client";

import { useEffect, useRef, useState, useCallback, memo } from "react";

interface CursorState {
  isHovering: boolean;
  hoverType: "default" | "card" | "button" | "link";
}

// High-performance gaming cursor using CSS transforms and RAF
const GamingCursor = memo(function GamingCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>();
  const mouseRef = useRef({ x: 0, y: 0 });
  const outerPosRef = useRef({ x: 0, y: 0 });
  const innerPosRef = useRef({ x: 0, y: 0 });
  const [cursorState, setCursorState] = useState<CursorState>({
    isHovering: false,
    hoverType: "default",
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  // Check for touch device on mount
  useEffect(() => {
    const hasHover = window.matchMedia("(hover: hover)").matches;
    setIsTouchDevice(!hasHover);

    if (hasHover) {
      document.body.style.cursor = "none";
    }

    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  // Optimized animation loop using RAF
  const animate = useCallback(() => {
    // Smooth interpolation for outer cursor (slower follow)
    outerPosRef.current.x += (mouseRef.current.x - outerPosRef.current.x) * 0.15;
    outerPosRef.current.y += (mouseRef.current.y - outerPosRef.current.y) * 0.15;

    // Faster interpolation for inner dot
    innerPosRef.current.x += (mouseRef.current.x - innerPosRef.current.x) * 0.35;
    innerPosRef.current.y += (mouseRef.current.y - innerPosRef.current.y) * 0.35;

    // Apply transforms directly (no React state updates in animation loop)
    if (outerRef.current) {
      outerRef.current.style.transform = `translate3d(${outerPosRef.current.x}px, ${outerPosRef.current.y}px, 0) translate(-50%, -50%)`;
    }
    if (innerRef.current) {
      innerRef.current.style.transform = `translate3d(${innerPosRef.current.x}px, ${innerPosRef.current.y}px, 0) translate(-50%, -50%)`;
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    // Start animation loop
    rafRef.current = requestAnimationFrame(animate);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Optimized hover detection using event delegation
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (target.closest("[data-cursor='card']") || target.closest(".valorant-card")) {
        setCursorState({ isHovering: true, hoverType: "card" });
      } else if (target.closest("button") || target.closest(".valorant-btn") || target.closest("[data-cursor='button']")) {
        setCursorState({ isHovering: true, hoverType: "button" });
      } else if (target.closest("a") || target.closest("[data-cursor='link']")) {
        setCursorState({ isHovering: true, hoverType: "link" });
      } else {
        setCursorState({ isHovering: false, hoverType: "default" });
      }
    };

    // Use passive listeners for better scroll performance
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [animate, isTouchDevice, isVisible]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  const cursorSize = cursorState.hoverType === "card" ? 70 : cursorState.hoverType === "button" ? 55 : cursorState.hoverType === "link" ? 45 : 36;

  return (
    <>
      {/* Outer cursor - Valorant crosshair style */}
      <div
        ref={outerRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.2s ease",
        }}
      >
        <div
          className="relative transition-all duration-200 ease-out"
          style={{
            width: cursorSize,
            height: cursorSize,
            transform: cursorState.isHovering ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          {/* Corner brackets SVG - Valorant style */}
          <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
            <path
              d="M 8 28 L 8 8 L 28 8"
              stroke="#ff4655"
              strokeWidth="3"
              strokeLinecap="square"
              className="transition-all duration-200"
              style={{
                filter: cursorState.isHovering ? "drop-shadow(0 0 8px #ff4655)" : "none",
              }}
            />
            <path
              d="M 72 8 L 92 8 L 92 28"
              stroke="#ff4655"
              strokeWidth="3"
              strokeLinecap="square"
              className="transition-all duration-200"
              style={{
                filter: cursorState.isHovering ? "drop-shadow(0 0 8px #ff4655)" : "none",
              }}
            />
            <path
              d="M 92 72 L 92 92 L 72 92"
              stroke="#ff4655"
              strokeWidth="3"
              strokeLinecap="square"
              className="transition-all duration-200"
              style={{
                filter: cursorState.isHovering ? "drop-shadow(0 0 8px #ff4655)" : "none",
              }}
            />
            <path
              d="M 28 92 L 8 92 L 8 72"
              stroke="#ff4655"
              strokeWidth="3"
              strokeLinecap="square"
              className="transition-all duration-200"
              style={{
                filter: cursorState.isHovering ? "drop-shadow(0 0 8px #ff4655)" : "none",
              }}
            />
          </svg>
        </div>
      </div>

      {/* Inner dot - precise aiming point */}
      <div
        ref={innerRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: "opacity 0.2s ease",
        }}
      >
        <div
          className="rounded-full bg-[#ff4655] transition-all duration-150"
          style={{
            width: cursorState.isHovering ? 5 : 7,
            height: cursorState.isHovering ? 5 : 7,
            boxShadow: cursorState.isHovering
              ? "0 0 12px #ff4655, 0 0 24px #ff4655"
              : "0 0 6px #ff4655",
          }}
        />
      </div>
    </>
  );
});

export default GamingCursor;
