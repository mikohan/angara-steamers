"use client";

import {
  useEffect,
  useRef,
  useState,
  MouseEvent as ReactMouseEvent,
  TouchEvent as ReactTouchEvent,
} from "react";
import { Sofa, Clock, Zap, ShieldCheck } from "lucide-react";
import { PROMISE_RECLEAN } from "@/data/brand";

const perks = [
  {
    icon: Zap,
    title: "Dirt and Odor Out",
    description:
      "We treat every stain, scrub in a non-toxic shampoo, rinse it, and a top-tier pro machine pulls the dirt back out.",
  },
  {
    icon: Sofa,
    title: "The Whole Couch",
    description:
      "Seats, every side of the cushions, the back, the sides and under the cushions. Sectionals are taken apart.",
  },
  {
    icon: Clock,
    title: "Exact Time, Fixed Price",
    description:
      "The technician comes at the time you picked. The price we quote is the price you pay, after you see the result.",
  },
  {
    icon: ShieldCheck,
    title: "Free Re-clean",
    description: PROMISE_RECLEAN,
  },
];

// before/after: image paths for the slider (same size, same framing). note: small line under the slider,
// e.g. "Example image" for AI pictures. Defaults keep the current rug photos.
export const CarpetSliderPerks = ({
  before = "/images/rug-before.jpg",
  after = "/images/rug-after.jpg",
  note,
}: { before?: string; after?: string; note?: string } = {}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [aspectRatio, setAspectRatio] = useState<number>(0.88); // Default to vertical image ratio
  const [sliderX, setSliderX] = useState<number>(0);
  const [imagesLoaded, setImagesLoaded] = useState<boolean>(false);

  const images = useRef<{
    clean: HTMLImageElement;
    dirty: HTMLImageElement;
  } | null>(null);

  // 1. Load Images & Calculate Natural Aspect Ratio
  useEffect(() => {
    const clean = new Image();
    const dirty = new Image();

    let loadedCount = 0;
    const handleLoad = () => {
      loadedCount++;
      if (loadedCount === 2) {
        // Calculate aspect ratio (height / width) based on the natural dimensions of the image
        if (dirty.naturalWidth > 0) {
          const ratio = dirty.naturalHeight / dirty.naturalWidth;
          setAspectRatio(ratio);
        }
        images.current = { clean, dirty };
        setImagesLoaded(true);
      }
    };

    clean.onload = handleLoad;
    dirty.onload = handleLoad;

    clean.src = after;
    dirty.src = before;
  }, [before, after]);

  // 2. Responsive Resizing Based on Dynamic Aspect Ratio
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      const { width } = entries[0].contentRect;
      if (width === 0) return;

      const height = width * aspectRatio;
      setDimensions({ width, height });
      setSliderX((prev) => (prev === 0 ? width / 2 : prev));
    });

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [aspectRatio]);

  // 3. Render Loop with Crisp Retain & Un-distorted Canvas Scale
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas || !images.current || !imagesLoaded || dimensions.width === 0)
      return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    // Handle High-DPI Display Sharpness
    canvas.width = dimensions.width * dpr;
    canvas.height = dimensions.height * dpr;
    ctx.scale(dpr, dpr);

    // Draw Dirty Image (Before)
    ctx.clearRect(0, 0, dimensions.width, dimensions.height);
    ctx.drawImage(
      images.current.dirty,
      0,
      0,
      dimensions.width,
      dimensions.height,
    );

    // Draw Clean Image (After) with Clip
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, sliderX, dimensions.height);
    ctx.clip();
    ctx.drawImage(
      images.current.clean,
      0,
      0,
      dimensions.width,
      dimensions.height,
    );
    ctx.restore();

    // Divider Line
    ctx.beginPath();
    ctx.moveTo(sliderX, 0);
    ctx.lineTo(sliderX, dimensions.height);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Slider Handle Knob
    ctx.beginPath();
    ctx.arc(sliderX, dimensions.height / 2, 18, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.15)";
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  useEffect(() => {
    requestAnimationFrame(draw);
  }, [sliderX, dimensions, imagesLoaded]);

  // 4. Interaction Handling
  const handleMove = (
    e: ReactMouseEvent<HTMLCanvasElement> | ReactTouchEvent<HTMLCanvasElement>,
  ): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clientX =
      "touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;

    setSliderX(Math.max(0, Math.min(clientX, dimensions.width)));
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 p-8">
      <div
        ref={containerRef}
        className="relative w-full md:w-1/2 touch-none select-none"
      >
        <canvas
          ref={canvasRef}
          style={{ width: dimensions.width, height: dimensions.height }}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          className="w-full h-auto cursor-ew-resize rounded-2xl shadow-2xl border-4 border-primary/20 block"
        />
        {note && <p className="mt-2 text-center text-xs text-muted">{note}</p>}
      </div>

      <div className="w-full md:w-1/2 space-y-10">
        <h2 className="text-3xl md:text-[2.5rem] leading-[1.15] font-bold tracking-tight text-foreground">
          It Looks New Again
        </h2>
        <div className="space-y-8">
          {perks.map((perk) => (
            <div key={perk.title} className="flex items-start gap-4">
              <div className="mt-1 p-4 bg-primary/10 rounded-2xl text-primary shrink-0">
                <perk.icon size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-1">
                  {perk.title}
                </h3>
                <p className="text-lg text-muted">{perk.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
