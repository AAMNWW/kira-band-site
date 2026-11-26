"use client";

import { createContext, useContext, useState } from "react";
import type { BandColor } from "@/lib/site";

type Ctx = { color: BandColor; setColor: (c: BandColor) => void };

const ColorContext = createContext<Ctx>({ color: "graphite", setColor: () => {} });

/** Colour state shared by the hero lineup, the buy card and the design chapter. */
export function ColorProvider({ children }: { children: React.ReactNode }) {
  const [color, setColor] = useState<BandColor>("graphite");
  return <ColorContext.Provider value={{ color, setColor }}>{children}</ColorContext.Provider>;
}

export const useColor = () => useContext(ColorContext);
