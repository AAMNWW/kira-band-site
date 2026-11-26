"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const Mic = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);

/** `low`: the photo is wide and tightly cropped at the top, so it sits lower in the card with its top edge faded out. */
type Card = { img: string; alt: string; w: number; h: number; title: string; tag: string; detail: string; gfx: React.ReactNode; low?: boolean };

const CARDS: Card[] = [
  {
    img: "/img/card-coat.webp",
    alt: "A man in a wool coat checks the band on his wrist beside a parked car",
    w: 574,
    h: 293,
    low: true,
    title: "Capture the idea before it’s gone.",
    tag: "Commute",
    detail: "One press on the side key starts a recording. Your voice note is transcribed and filed by the time you reach the office.",
    gfx: (
      <div className="gfx rec-pill">
        <span className="led" />
        <span className="bars">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <b>00:42</b>
      </div>
    ),
  },
  {
    img: "/img/card-office.webp",
    alt: "A man in a blazer glances at his wrist while holding a phone",
    w: 560,
    h: 592,
    title: "Minutes, written while you walk out.",
    tag: "Office",
    detail: "Every meeting comes back as a summary, a mind map and a to-do list with owners. Share it before anyone reaches their desk.",
    gfx: (
      <div className="gfx sheet">
        <b>To-do · from today&apos;s sync</b>
        <div>
          <i className="on" />
          <s>Confirm November launch week</s>
        </div>
        <div>
          <i />
          Firmware freeze by 24 Oct
        </div>
        <div>
          <i />
          Brief regional partners
        </div>
      </div>
    ),
  },
  {
    img: "/img/card-drive.webp",
    alt: "A driver taps the band on his wrist at the wheel at night",
    w: 465,
    h: 419,
    title: "Record on the move.",
    tag: "Drive",
    detail: "No phone in hand, no screen to look at. Tap once to start, once to stop. The note is waiting in the app when you park.",
    gfx: (
      <div className="gfx note">
        <span className="mic">
          <Mic />
        </span>
        <b>Voice note</b>
        <span>3:12 · transcribing</span>
      </div>
    ),
  },
  {
    img: "/img/card-gym.webp",
    alt: "An athlete lifts a dumbbell wearing the band",
    w: 465,
    h: 419,
    title: "Measure every rep.",
    tag: "Train",
    detail: "160+ sport modes, continuous heart rate and HRV, and an IP67 seal that doesn’t mind sweat or the shower afterwards.",
    gfx: (
      <div className="gfx ring">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle className="t" cx="50" cy="50" r="42" />
          <circle className="v" cx="50" cy="50" r="42" />
        </svg>
        <div>
          <b>142</b>
          <span>bpm · zone 4</span>
        </div>
      </div>
    ),
  },
  {
    img: "/img/card-train.webp",
    alt: "A woman lifts a dumbbell in a gym, the band on her wrist",
    w: 590,
    h: 284,
    title: "Know your limits. Then move them.",
    tag: "Recover",
    detail: "Heart-rate variability and sleep staging tell you whether today is a push day or a rest day, before you decide for yourself.",
    gfx: (
      <div className="gfx trace">
        <b>HRV 66 ms</b>
        <svg viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 L30 40 L40 36 L50 42 L60 40 L75 40 L82 12 L90 64 L98 40 L130 40 L140 36 L150 42 L160 40 L175 40 L182 10 L190 66 L198 40 L230 40 L240 36 L250 42 L260 40 L275 40 L282 12 L290 64 L298 40 L330 40 L340 36 L350 42 L360 40 L375 40 L382 10 L390 66 L400 40" />
        </svg>
      </div>
    ),
  },
  {
    img: "/img/card-room.webp",
    alt: "A presenter speaks to a seated audience, the band on his wrist",
    w: 580,
    h: 745,
    title: "Hear the whole room.",
    tag: "Present",
    detail: "Long-distance pickup and AI noise reduction mean the question from the back row lands in the transcript as clearly as your answer.",
    gfx: (
      <div className="gfx sound">
        <i />
        <i />
        <i />
        <span className="mic">
          <Mic />
        </span>
      </div>
    ),
  },
];

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export default function Moments() {
  const car = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const c = car.current;
    if (!c) return;
    setAtStart(c.scrollLeft < 8);
    setAtEnd(c.scrollLeft + c.clientWidth >= c.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const c = car.current;
    if (!c) return;
    update();
    c.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update, { passive: true });
    return () => {
      c.removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir: number) => {
    const c = car.current;
    if (!c) return;
    const card = c.querySelector(".mo");
    const step = card ? card.getBoundingClientRect().width + 16 : 400;
    c.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <>
      <div className="moments-head">
        <div>
          <p className="eyebrow rv">Everywhere you go</p>
          <h3 className="h3 rv d1">One band for the whole day.</h3>
        </div>
        <div className="car-nav rv d2" aria-label="Scroll cards">
          <button type="button" id="car-prev" aria-label="Previous" disabled={atStart} onClick={() => scroll(-1)}>
            <Arrow d="M15 5l-7 7 7 7" />
          </button>
          <button type="button" id="car-next" aria-label="Next" disabled={atEnd} onClick={() => scroll(1)}>
            <Arrow d="M9 5l7 7-7 7" />
          </button>
        </div>
      </div>
      <div className="moments rv" id="moments" ref={car}>
        {CARDS.map((c, i) => (
          <article key={c.tag} className={`mo${c.low ? " mo-low" : ""}${open === i ? " open" : ""}`}>
            <Image src={c.img} alt={c.alt} width={c.w} height={c.h} sizes="(max-width:625px) 80vw, 500px" />
            <h3>{c.title}</h3>
            {c.gfx}
            <span className="tag">{c.tag}</span>
            <button
              className="plus"
              type="button"
              aria-expanded={open === i}
              aria-label="More about this"
              onClick={() => setOpen(open === i ? null : i)}
            >
              +
            </button>
            <div className="detail">{c.detail}</div>
          </article>
        ))}
      </div>
    </>
  );
}
