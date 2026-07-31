"use client";

import dynamic from "next/dynamic";

// Lazy load heavy components on client side only
export const GamingCursor = dynamic(() => import("@/components/ui/GamingCursor"), {
  ssr: false,
});

export const ValorantScene = dynamic(() => import("@/components/ui/ValorantScene"), {
  ssr: false,
});

export const SmoothScroll = dynamic(() => import("@/components/ui/SmoothScroll"), {
  ssr: false,
});

export const PageTransitions = dynamic(() => import("@/components/ui/PageTransitions"), {
  ssr: false,
});
