"use client";

import Image from "next/image";
import { useColor } from "./ColorContext";

const IMGS = [
  { id: "graphite", src: "/img/band-graphite.webp", alt: "Kira Band in Graphite: black woven nylon strap with reflective dots", w: 703, h: 900 },
  { id: "moss", src: "/img/band-moss.webp", alt: "Kira Band in Moss: olive-green woven nylon strap", w: 730, h: 880 },
  { id: "sand", src: "/img/band-sand.webp", alt: "Kira Band in Sand: pale woven nylon strap with a gold module", w: 730, h: 880 },
] as const;

export default function DesignStage() {
  const { color } = useColor();
  return (
    <div className="swatch-stage rv" id="stage">
      {IMGS.map((m) => (
        <Image
          key={m.id}
          src={m.src}
          className={color === m.id ? "on" : undefined}
          alt={m.alt}
          width={m.w}
          height={m.h}
          sizes="(max-width:860px) 100vw, 540px"
        />
      ))}
    </div>
  );
}
