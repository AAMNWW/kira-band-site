"use client";

import { COLORS, COLOR_NAMES } from "@/lib/site";
import { useColor } from "./ColorContext";

/** The three colour buttons; optionally followed by the colour name label. */
export function SwatchButtons() {
  const { color, setColor } = useColor();
  return (
    <>
      {COLORS.map((c) => (
        <button
          key={c.id}
          type="button"
          className="sw"
          style={{ "--c": c.swatch } as React.CSSProperties}
          aria-pressed={color === c.id}
          aria-label={c.name}
          onClick={() => setColor(c.id)}
        >
          <i />
        </button>
      ))}
    </>
  );
}

export function SwatchName({ className }: { className?: string }) {
  const { color } = useColor();
  return <span className={className}>{COLOR_NAMES[color]}</span>;
}
