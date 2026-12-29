"use client";

import { useState } from "react";

export function HeroCircles() {
  const [filled, setFilled] = useState<0 | 1>(0);
  const [hovered, setHovered] = useState<0 | 1 | null>(null);

  return (
    <>
      {([0, 1] as const).map((index) => {
        const isFilled = filled === index;
        const isHovered = hovered === index;
        const position = index === 0 ? "right-[-6rem] top-10" : "right-10 top-24";

        return (
          <button
            key={index}
            type="button"
            onClick={() => setFilled(isFilled ? (index === 0 ? 1 : 0) : index)}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
            aria-pressed={isFilled}
            aria-label={isFilled ? "Filled coral circle — click to switch" : "Outlined circle — click to fill"}
            className={`absolute ${position} h-72 w-72 rounded-full transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral ${
              isFilled
                ? "border border-coral bg-coral shadow-[0_24px_60px_rgba(255,77,46,0.22)]"
                : isHovered
                  ? "border border-coral bg-coral/10"
                  : "border border-line bg-transparent"
            } hover:scale-[1.03]`}
          />
        );
      })}
    </>
  );
}
