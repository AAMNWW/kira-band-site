"use client";

import { useEffect } from "react";

/** Scroll reveal: adds `.in` to every `.rv` (and `.metric`) once it enters the viewport. */
export default function Reveal() {
  useEffect(() => {
    const rv = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
    const vh = window.innerHeight;
    rv.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.98) el.classList.add("in");
    });
    if (!("IntersectionObserver" in window)) {
      rv.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    rv.forEach((el) => {
      if (!el.classList.contains("in")) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
