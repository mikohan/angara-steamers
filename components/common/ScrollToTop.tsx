"use client";

import Lenis from "lenis"; // Import the native class type
import { useLenis } from "lenis/react";
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";

// raisedOnPaths: pages with a bar at the bottom of the phone screen (the ad
// landing pages). There the button is smaller and sits above that bar.
export default function ScrollToTop({
  raisedOnPaths = [],
}: {
  raisedOnPaths?: string[];
} = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();
  const raised = !!pathname && raisedOnPaths.includes(pathname);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    // Type the instance event payload cleanly using Lenis
    const handleScroll = (instance: Lenis) => {
      setIsVisible(instance.scroll > 400);
    };

    lenis.on("scroll", handleScroll);

    return () => {
      lenis.off("scroll", handleScroll);
    };
  }, [lenis]);

  const handleClick = () => {
    lenis?.scrollTo(0, { duration: 1.2 });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={handleClick}
      className={`fixed z-50 flex cursor-pointer items-center justify-center rounded-full bg-foreground text-background opacity-60 shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 ${
        raised
          ? "right-4 bottom-24 h-12 w-12 md:right-8 md:bottom-8 md:h-16 md:w-16"
          : "right-8 bottom-8 h-16 w-16"
      }`}
      aria-label="Scroll to top"
      data-scroll-top
    >
      <ArrowUp className="h-6 w-6 stroke-[2.5]" />
    </button>
  );
}
