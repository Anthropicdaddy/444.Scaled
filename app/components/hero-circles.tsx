"use client";

import { useEffect, useState } from "react";

type Offset = { x: number; y: number };

export function HeroCircles() {
  const [filled, setFilled] = useState<0 | 1>(0);
  const [hovered, setHovered] = useState<0 | 1 | null>(null);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero) return;

    function onMove(event: PointerEvent) {
      const rect = hero?.getBoundingClientRect();
      if (!rect) return;
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      setOffset({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
    }

    function onLeave() {
      setOffset({ x: 0, y: 0 });
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      {([0, 1] as const).map((index) => {
        const isFilled = filled === index;
        const isHovered = hovered === index;
        const position = index === 0 ? "right-[-6rem] top-10" : "right-10 top-24";
        const depth = index === 0 ? 28 : 18;
        const drift = `translate3d(${(-offset.x * depth).toFixed(1)}px, ${(-offset.y * depth).toFixed(1)}px, 0)`;

        return (
          <div
            key={index}
            className={`pointer-events-none absolute ${position} h-72 w-72 transition-transform duration-500 ease-out`}
            style={{ transform: drift }}
          >
            <button
              type="button"
              onClick={() => setFilled(isFilled ? (index === 0 ? 1 : 0) : index)}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(index)}
              onBlur={() => setHovered(null)}
              aria-pressed={isFilled}
              aria-label={isFilled ? "Filled coral circle — click to switch" : "Outlined circle — click to fill"}
              className={`h-full w-full rounded-full transition-colors duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral/60 ${
                index === 0 ? "hero-circle-a" : "hero-circle-b"
              } ${
                isFilled
                  ? isHovered
                    ? "border border-coral/45 bg-coral/35 shadow-[0_20px_60px_rgba(255,77,46,0.12)]"
                    : "border border-coral/40 bg-coral/25 shadow-[0_20px_60px_rgba(255,77,46,0.1)]"
                  : isHovered
                    ? "border border-coral/50 bg-coral/10"
                    : "border border-line bg-transparent"
              }`}
            />
          </div>
        );
      })}
    </>
  );
}
