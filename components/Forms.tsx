"use client";

import { KIRA_URL } from "@/lib/site";

/* Both forms hand off to kiraai.ai on submit. The email typed here is not sent anywhere. */
const goToKira = (e: React.FormEvent) => {
  e.preventDefault();
  window.location.assign(KIRA_URL);
};

/** "Be first on the wrist" notify form. */
export function NotifyForm() {
  return (
    <>
      <form className="notify rv d3" id="notify-form" noValidate onSubmit={goToKira}>
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input id="email" type="email" name="email" placeholder="you@company.com" autoComplete="email" />
        <button className="btn btn-primary" type="submit">
          Notify me
        </button>
      </form>
      <p className="notify-ok" id="notify-ok" aria-live="polite" />
    </>
  );
}

/** Footer newsletter form. */
export function FootForm() {
  return (
    <>
      <form className="foot-form" id="foot-form" noValidate onSubmit={goToKira}>
        <label htmlFor="foot-email" className="sr-only">
          Email address
        </label>
        <input id="foot-email" type="email" name="email" placeholder="Email address" autoComplete="email" />
        <button type="submit" aria-label="Subscribe">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
      <p className="foot-ok" id="foot-ok" aria-live="polite" />
    </>
  );
}
