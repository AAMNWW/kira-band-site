"use client";

import { useEffect, useRef, useState } from "react";

const C = 163.4;
const SEGS = [
  { color: "#5b6bff", pct: 46, off: 0, label: "Deep 3 h 27 m" },
  { color: "#a5aefc", pct: 32, off: 46, label: "Light 2 h 24 m" },
  { color: "#3ce06f", pct: 12, off: 78, label: "REM 54 m" },
  { color: "#f0b64a", pct: 10, off: 90, label: "Awake 45 m" },
];

/** Sleep-stage ring: each segment sweeps in once the card is 40% on screen. */
export default function SleepMetric() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="metric wide rv d4" ref={ref}>
      <svg className="ring" viewBox="0 0 64 64" aria-hidden="true">
        <circle className="bg" cx="32" cy="32" r="26" />
        {SEGS.map((s) => (
          <circle
            key={s.color}
            className="seg"
            cx="32"
            cy="32"
            r="26"
            stroke={s.color}
            strokeDasharray={C}
            transform={`rotate(${on ? -90 + s.off * 3.6 : -90} 32 32)`}
            style={{ strokeDashoffset: on ? (C - (C * s.pct) / 100).toFixed(1) : C }}
          />
        ))}
      </svg>
      <div>
        <span className="lbl" style={{ marginBottom: 8 }}>
          <i />
          Sleep · 7 h 30 m
        </span>
        <div className="sleep-legend">
          {SEGS.map((s) => (
            <span key={s.color}>
              <i style={{ background: s.color }} />
              {s.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
