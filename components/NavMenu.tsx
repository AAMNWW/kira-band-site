"use client";

import { useEffect, useRef, useState } from "react";
import { KIRA_URL } from "@/lib/site";

/** Hamburger button + dropdown with the section links. Shown only below 900px (see globals.css). */
export default function NavMenu({ links }: { links: [string, string][] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.closest("header")?.contains(e.target as Node)) close();
    };
    const mq = matchMedia("(min-width: 901px)");
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    addEventListener("scroll", close, { passive: true });
    mq.addEventListener("change", close);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onDown);
      removeEventListener("scroll", close);
      mq.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="menu-wrap">
      <button
        type="button"
        className={`menu-btn${open ? " open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path className="l1" d="M6 9.5h12" />
          <path className="l2" d="M6 14.5h12" />
        </svg>
      </button>
      <nav id="mobile-menu" className={`mobile-menu${open ? " open" : ""}`} aria-label="Sections" aria-hidden={!open}>
        {links.map(([href, label]) => (
          <a key={href} href={href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="btn btn-primary mobile-menu-cta" href={KIRA_URL} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
          Buy now
        </a>
      </nav>
    </div>
  );
}
