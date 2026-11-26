"use client";

import { useEffect, useRef, useState } from "react";

export default function Battery() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    let raf = 0;
    const ro = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        ro.disconnect();
        setInView(true);
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const t0 = performance.now(),
          D = reduce ? 1 : 2400;
        const step = (now: number) => {
          const k = Math.min(1, (now - t0) / D);
          setPct(Math.round((1 - Math.pow(1 - k, 3)) * 100));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );
    ro.observe(ring);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="chapter" id="battery" aria-labelledby="battery-h">
      <div className="wrap">
        <div className="battery">
          <div>
            <p className="eyebrow rv">Battery</p>
            <h2 id="battery-h" className="h2 rv d1">
              Charge over coffee.
              <br />
              Record all day.
            </h2>
            <p className="lede rv d2">
              A 220 mAh cell, a magnetic charger that snaps on without a connector to wear out, and recording that keeps going while it fills.
            </p>
            <div className="bat-list rv d3">
              <div>
                <b>1.2 h</b>
                <span>Magnetic fast charge, empty to full.</span>
              </div>
              <div>
                <b>220 mAh</b>
                <span>Enough for the longest day of back-to-back sessions.</span>
              </div>
              <div>
                <b>While charging</b>
                <span>Keep recording through an all-day offsite with the cable attached.</span>
              </div>
            </div>
          </div>
          <div className={`ring-stage rv${inView ? " in" : ""}`} id="ring" ref={ringRef}>
            <svg viewBox="0 0 340 340" aria-hidden="true">
              <circle className="track" cx="170" cy="170" r="150" />
              <circle className="fill" cx="170" cy="170" r="150" transform="rotate(-90 170 170)" />
            </svg>
            <div className="ring-lbl">
              <div>
                <b id="ring-pct">{pct}%</b>
                <span>charged in 1.2 h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
