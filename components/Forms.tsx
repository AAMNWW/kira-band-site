"use client";

import { KIRA_URL } from "@/lib/site";

/* The notify form hands off to kiraai.ai on submit. The email typed here is not sent anywhere. */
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
