"use client";

import { useEffect, useRef, useState } from "react";

const fmt = (s: number) =>
  [s / 3600, (s / 60) % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");

export function WaveTime() {
  const [s, setS] = useState(4328);
  useEffect(() => {
    const id = setInterval(() => setS((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="time" id="wave-time">
      {fmt(s)}
    </span>
  );
}

/** Animated waveform bars drawn on a canvas, coloured from the theme's --wave-rgb token. */
export function WaveCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let waveRGB = "60,224,111";
    const readRGB = () => {
      waveRGB = getComputedStyle(root).getPropertyValue("--wave-rgb").trim() || "60,224,111";
    };
    let w = 0,
      h = 0,
      t = 0,
      raf: number | null = null,
      visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const N = 96;
    const bars = new Array(N).fill(0).map(() => 0.1);

    function render(dt: number) {
      t += dt;
      ctx!.clearRect(0, 0, w, h);
      const gap = 3,
        bw = Math.max(2, (w - gap * (N - 1)) / N);
      const cy = h / 2;
      for (let i = 0; i < N; i++) {
        const env = Math.sin(t * 1.3 + i * 0.19) * 0.5 + 0.5;
        const speech = Math.pow(Math.max(0, Math.sin(t * 2.1 + i * 0.07)), 2) * (0.55 + 0.45 * Math.sin(t * 0.6 + i * 0.3));
        const target = 0.08 + 0.9 * env * speech + Math.random() * 0.06;
        bars[i] += (target - bars[i]) * 0.18;
        const bh = Math.max(3, bars[i] * h * 0.92);
        const x = i * (bw + gap);
        const a = 0.35 + 0.65 * bars[i];
        ctx!.fillStyle = `rgba(${waveRGB},${a.toFixed(3)})`;
        ctx!.beginPath();
        if (typeof ctx!.roundRect === "function") ctx!.roundRect(x, cy - bh / 2, bw, bh, bw / 2);
        else ctx!.rect(x, cy - bh / 2, bw, bh);
        ctx!.fill();
      }
    }
    function size() {
      const r = cv!.getBoundingClientRect();
      w = r.width;
      h = r.height;
      cv!.width = w * dpr;
      cv!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (w && h) render(0);
    }
    function draw() {
      render(0.016);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
      else raf = null;
    }

    readRGB();
    size();
    for (let i = 0; i < N; i++) bars[i] = 0.12 + 0.7 * Math.abs(Math.sin(i * 0.35)) * Math.abs(Math.sin(i * 0.09));
    render(0);

    const onTheme = () => {
      readRGB();
      if (!raf) render(0);
    };
    const mq = matchMedia("(prefers-color-scheme: light)");
    addEventListener("resize", size, { passive: true });
    addEventListener("kb-themechange", onTheme);
    mq.addEventListener("change", onTheme);

    let io: IntersectionObserver | null = null;
    if (!reduce) {
      visible = false;
      io = new IntersectionObserver(
        (es) => {
          visible = es[0].isIntersecting;
          if (visible && !raf) raf = requestAnimationFrame(draw);
          else if (!visible && raf) {
            cancelAnimationFrame(raf);
            raf = null;
          }
        },
        { threshold: 0 }
      );
      io.observe(cv);
    }
    return () => {
      removeEventListener("resize", size);
      removeEventListener("kb-themechange", onTheme);
      mq.removeEventListener("change", onTheme);
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas className="wave-canvas" id="wave" ref={ref} aria-hidden="true" />;
}

type Line = { id: number; who: string; text: string };

const INITIAL: Line[] = [
  { id: 0, who: "Mara", text: "If we move the launch to the second week of November we get the full retail window." },
  { id: 1, who: "Daniel", text: "Then engineering needs the final firmware by the 24th." },
  { id: 2, who: "Mara", text: "Agreed. Let's put that in the minutes and assign it to" },
];

const SCRIPT: [string, string][] = [
  ["Daniel", "I’ll have a draft schedule in the channel by Friday."],
  ["Priya", "And marketing will brief the regional partners once the date is locked."],
  ["Mara", "Then we’re done. Same time next week."],
  ["Daniel", "One more thing: the firmware freeze date needs to be in the minutes too."],
  ["Priya", "Noted. I’ll add it."],
];

/** Live transcript that types itself out, keeping the last three lines on screen. */
export function Transcript() {
  const [lines, setLines] = useState<Line[]>(INITIAL);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const intervals: ReturnType<typeof setInterval>[] = [];
    let li = 0;
    let nextId = 3;

    const typeLine = () => {
      const [who, text] = SCRIPT[li % SCRIPT.length];
      const id = nextId++;
      setLines((prev) => [...(prev.length >= 3 ? prev.slice(1) : prev), { id, who, text: "" }]);
      let i = 0;
      const iv = setInterval(() => {
        i++;
        setLines((prev) => prev.map((l) => (l.id === id ? { ...l, text: text.slice(0, i) } : l)));
        if (i >= text.length) {
          clearInterval(iv);
          li++;
          timers.push(setTimeout(typeLine, 1400));
        }
      }, 34);
      intervals.push(iv);
    };

    /* finish the first, half-typed line */
    const tail = " Daniel.";
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setLines((prev) => prev.map((l) => (l.id === 2 ? { ...l, text: INITIAL[2].text + tail.slice(0, i) } : l)));
      if (i >= tail.length) {
        clearInterval(iv);
        timers.push(setTimeout(typeLine, 1200));
      }
    }, 60);
    intervals.push(iv);

    return () => {
      timers.forEach(clearTimeout);
      intervals.forEach(clearInterval);
    };
  }, []);

  return (
    <div className="transcript" id="transcript" aria-live="off">
      {lines.map((l, idx) => (
        <p key={l.id} className={idx === lines.length - 1 ? "cur" : undefined}>
          <span className="who">{l.who}</span>
          <span>{l.text}</span>
        </p>
      ))}
    </div>
  );
}
