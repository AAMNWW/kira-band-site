"use client";

import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "Be first on the wrist" notify form (in-page only, no backend). */
export function NotifyForm() {
  const [value, setValue] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  return (
    <>
      <form
        className="notify rv d3"
        id="notify-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const v = value.trim();
          if (!EMAIL_RE.test(v)) {
            setMsg({ text: "Enter a valid email address.", ok: false });
            (e.currentTarget.elements.namedItem("email") as HTMLInputElement | null)?.focus();
            return;
          }
          setMsg({ text: `Noted. We’ll write to ${v} on launch day.`, ok: true });
          setValue("");
        }}
      >
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="you@company.com"
          autoComplete="email"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Notify me
        </button>
      </form>
      <p className="notify-ok" id="notify-ok" aria-live="polite" style={msg ? { color: msg.ok ? "var(--led)" : "var(--fg-2)" } : undefined}>
        {msg?.text}
      </p>
    </>
  );
}

/** Footer newsletter form (in-page only, no backend). */
export function FootForm() {
  const [value, setValue] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  return (
    <>
      <form
        className="foot-form"
        id="foot-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!EMAIL_RE.test(value.trim())) {
            setMsg({ text: "Enter a valid email address.", ok: false });
            return;
          }
          setMsg({ text: "Subscribed. Welcome to Kira.", ok: true });
          setValue("");
        }}
      >
        <label htmlFor="foot-email" className="sr-only">
          Email address
        </label>
        <input
          id="foot-email"
          type="email"
          name="email"
          placeholder="Email address"
          autoComplete="email"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" aria-label="Subscribe">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
      <p className="foot-ok" id="foot-ok" aria-live="polite" style={msg ? { color: msg.ok ? "#3ce06f" : "rgba(255,255,255,.7)" } : undefined}>
        {msg?.text}
      </p>
    </>
  );
}
