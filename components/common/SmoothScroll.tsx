"use client";

import { ReactLenis } from "lenis/react";
// Lenis needs its own small stylesheet. Without it the page keeps
// "height: 100%" on <html> (the h-full class in app/layout.tsx), and the smooth
// scroll stutters and fights the browser. The stylesheet sets the height to auto
// while Lenis runs.
import "lenis/dist/lenis.css";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        // lerp sets the feel: higher is snappier. "duration" was removed here,
        // because Lenis ignores it when lerp is set.
        lerp: 0.12,
        smoothWheel: true, // Explicitly enable for better cross-browser feel
      }}
    >
      {children}
    </ReactLenis>
  );
}
