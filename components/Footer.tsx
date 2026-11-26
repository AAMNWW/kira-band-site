import Image from "next/image";
import { KIRA_URL } from "@/lib/site";
import { FootForm } from "./Forms";

const PAY = [
  { src: "/img/pay-amex.png", alt: "American Express", w: 80, h: 79 },
  { src: "/img/pay-applepay.png", alt: "Apple Pay", w: 129, h: 84 },
  { src: "/img/pay-mastercard.png", alt: "Mastercard", w: 97, h: 60 },
  { src: "/img/pay-paypal.png", alt: "PayPal", w: 146, h: 44 },
  { src: "/img/pay-visa.png", alt: "Visa", w: 112, h: 39 },
];

const COLS: { title: string; links: [string, React.ReactNode][] }[] = [
  { title: "Our Company", links: [["#about", "About Us"], ["#leadership", "Leadership"], ["#newsroom", "Newsroom"], ["#careers", "Careers"]] },
  { title: "Support", links: [["#health", "Heart Rate Monitoring"], ["#orders", "My Orders"], ["#contact", "Contact"]] },
  {
    title: "Partner With Us",
    links: [
      ["#organizations", <>For Organizations <span aria-hidden="true">↗</span></>],
      ["#developers", "Developers"],
    ],
  },
  {
    title: "Connect",
    links: [["#facebook", "Facebook"], ["#instagram", "Instagram"], ["#pinterest", "Pinterest"], ["#tiktok", "TikTok"], ["#x", "X"], ["#youtube", "YouTube"]],
  },
];

const LEGAL: [string, string][] = [
  ["#terms", "Terms & Conditions"],
  ["#privacy", "Privacy Policy"],
  ["#accessibility", "Accessibility"],
  ["#ip", "IP Notice"],
  ["#security", "Security Center"],
];

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-top">
          <Image src="/img/logo-white.png" alt="Kira ai" width={640} height={263} className="foot-logo" sizes="83px" />
          <ul className="pay" aria-label="Accepted payment methods">
            {PAY.map((p) => (
              <li key={p.alt}>
                <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="80px" />
              </li>
            ))}
          </ul>
        </div>
        <div className="foot-grid">
          <div className="foot-news">
            <h3>Receive articles, tips, and offers from Kira</h3>
            <FootForm />
            <p className="foot-small">
              We care about protecting your data.
              <br />
              Read more in our <a href={KIRA_URL}>Privacy Policy</a>.
            </p>
          </div>
          {COLS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h4>{c.title}</h4>
              {c.links.map(([href, label]) => (
                <a key={href} href={KIRA_URL}>
                  {label}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <div className="foot-bottom">
          <div>
            <nav className="foot-legal" aria-label="Legal">
              {LEGAL.map(([href, label]) => (
                <a key={href} href={KIRA_URL}>
                  {label}
                </a>
              ))}
            </nav>
            <p className="foot-copy">
              © 2026 Kira ASI Inc. All rights reserved. Kira, Kira ai and Kira Band are trademarks of Kira ASI Inc. and may not be used without permission. Health readings are for wellness reference and are not a medical device.
            </p>
          </div>
          <a className="lang-btn" href={KIRA_URL}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
            </svg>
            English
          </a>
        </div>
      </div>
    </footer>
  );
}
