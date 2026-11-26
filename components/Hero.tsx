"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { KIRA_URL, type BandColor } from "@/lib/site";
import { useColor } from "./ColorContext";
import { SwatchButtons, SwatchName } from "./Swatches";

const LINEUP: { id: BandColor; src: string; alt: string; w: number; h: number }[] = [
  { id: "moss", src: "/img/band-moss.webp", alt: "Kira Band in Moss: olive-green woven nylon loop with a black module", w: 730, h: 880 },
  { id: "graphite", src: "/img/band-graphite.webp", alt: "Kira Band in Graphite: black woven nylon loop with a black module, its green status light lit", w: 703, h: 900 },
  { id: "sand", src: "/img/band-sand.webp", alt: "Kira Band in Sand: pale oatmeal woven nylon loop with a gold module", w: 730, h: 880 },
];

const pad = (s: number) =>
  [s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");

export default function Hero() {
  const { color, setColor } = useColor();
  const [rec, setRec] = useState(0);
  const lineupRef = useRef<HTMLDivElement>(null);

  /* REC timer */
  useEffect(() => {
    const t0 = Date.now();
    const id = setInterval(() => setRec(Math.floor((Date.now() - t0) / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  /* hero parallax */
  useEffect(() => {
    const hv = lineupRef.current;
    if (!hv) return;
    let tk = false;
    const onScroll = () => {
      if (tk) return;
      tk = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        hv.style.transform = `translateY(${Math.min(y * 0.08, 40)}px)`;
        hv.style.opacity = String(Math.max(0, 1 - y / 900));
        tk = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="hero-glow" />
      <div className="wrap">
        <div className="hero-logo rv" aria-label="Kira ai">
          <Image className="logo-l" src="/img/logo-black.png" alt="Kira ai" width={640} height={263} sizes="117px" preload />
          <Image className="logo-d" src="/img/logo-white.png" alt="" width={640} height={263} sizes="117px" preload />
        </div>
        <p className="eyebrow rv">Introducing</p>
        <h1 id="hero-h" className="rv d1">
          Kira Band
        </h1>
        <p className="lede rv d2">Every word in the room. Every beat of your heart.</p>
        <p className="sub rv d3">
          A 22-gram band that records any conversation, writes the minutes before you leave the table, and keeps an eye on your body while you work.
        </p>
        <div className="hero-cta rv d4">
          <a className="btn btn-primary" href={KIRA_URL}>
            Notify me
          </a>
          <a className="btn btn-ghost" href={KIRA_URL}>
            Tech specs
          </a>
        </div>
        {/* Bands, REC timer and colour picker move together on scroll so they never overlap. */}
        <div className="hero-stage" ref={lineupRef}>
        <div className="lineup rv d3" id="lineup" role="group" aria-label="Kira Band colours">
          {LINEUP.map((b) => (
            <figure
              key={b.id}
              className={`lu${color === b.id ? " active" : ""}`}
              data-color={b.id}
              onClick={() => setColor(b.id)}
              onMouseEnter={() => {
                if (matchMedia("(hover:hover)").matches) setColor(b.id);
              }}
            >
              <Image
                src={b.src}
                alt={b.alt}
                width={b.w}
                height={b.h}
                sizes="(max-width:720px) min(100vw, 420px), 400px"
                quality={90}
                preload
              />
            </figure>
          ))}
        </div>
        <div className="rec rv d4" aria-live="off">
          <i />
          <span id="rec-time">{pad(rec)}</span>
          <span style={{ color: "var(--fg-3)" }}>REC</span>
        </div>
        <div className="hero-swatches rv d4" role="group" aria-label="Choose a colour">
          <SwatchButtons />
          <SwatchName className="sw-name" />
        </div>
        </div>
      </div>
    </section>
  );
}
