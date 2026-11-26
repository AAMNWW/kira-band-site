"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { COLORS, COLOR_NAMES } from "@/lib/site";
import { useColor } from "./ColorContext";
import { SwatchButtons } from "./Swatches";

const PRICE = 799;
const EXTRA = 99;

const MEDIA = [
  { id: "graphite", src: "/img/band-graphite.webp", w: 703, h: 900 },
  { id: "moss", src: "/img/band-moss.webp", w: 730, h: 880 },
  { id: "sand", src: "/img/band-sand.webp", w: 730, h: 880 },
] as const;

export default function BuyCard() {
  const { color } = useColor();
  const [strap, setStrap] = useState<"single" | "extra">("single");
  const [cartN, setCartN] = useState(0);
  const [added, setAdded] = useState(false);
  const [msg, setMsg] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const total = PRICE + (strap === "extra" ? EXTRA : 0);

  const addToCart = () => {
    const n = cartN + 1;
    setCartN(n);
    setAdded(true);
    setMsg(`Kira Band · ${COLOR_NAMES[color]} · AED ${total.toLocaleString("en")} · ${n} in cart`);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="buy rv" id="buy" aria-labelledby="buy-h">
      <div className="buy-media">
        {MEDIA.map((m) => (
          <Image
            key={m.id}
            src={m.src}
            className={color === m.id ? "on" : undefined}
            alt={`Kira Band in ${COLORS.find((c) => c.id === m.id)!.name}`}
            width={m.w}
            height={m.h}
            sizes="(max-width:860px) 100vw, 600px"
          />
        ))}
      </div>
      <div className="buy-panel">
        <h3 id="buy-h">Kira Band</h3>
        <p className="buy-tag">The 22-gram band that writes your minutes.</p>
        <div className="buy-swatches" role="group" aria-label="Colour">
          <SwatchButtons />
        </div>
        <p className="buy-price">
          <span>{COLOR_NAMES[color]}</span>
          <span className="dash">–</span>
          <span className="amt">AED {total.toLocaleString("en")}</span>
        </p>

        <div className="buy-opt">
          <div className="buy-opt-head">
            <b>Strap</b>
            <span>One size, fits 140–210 mm wrists</span>
          </div>
          <label className={`opt${strap === "single" ? " on" : ""}`}>
            <input type="radio" name="strap" value="single" checked={strap === "single"} onChange={() => setStrap("single")} />
            <span>Band with one strap</span>
            <em>Included</em>
            <i />
          </label>
          <label className={`opt${strap === "extra" ? " on" : ""}`}>
            <input type="radio" name="strap" value="extra" checked={strap === "extra"} onChange={() => setStrap("extra")} />
            <span>Add a second strap in another colour</span>
            <em>+ AED 99</em>
            <i />
          </label>
        </div>

        <div className="buy-cta">
          <button className={`btn btn-cart${added ? " added" : ""}`} type="button" id="add-cart" onClick={addToCart}>
            {added ? "Added to cart" : "Add to Cart"}
          </button>
          <p className="buy-ok" id="buy-ok" aria-live="polite">
            {msg}
          </p>
        </div>
        <ul className="buy-trust">
          <li>Free shipping in the UAE</li>
          <li>30-day returns</li>
          <li>2-year warranty</li>
          <li>AI minutes free forever</li>
        </ul>
      </div>
    </div>
  );
}
