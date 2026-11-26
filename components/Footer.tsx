import Image from "next/image";
import { KIRA_URL } from "@/lib/site";

const PAY = [
  { src: "/img/pay-amex.png", alt: "American Express", w: 80, h: 79 },
  { src: "/img/pay-applepay.png", alt: "Apple Pay", w: 129, h: 84 },
  { src: "/img/pay-mastercard.png", alt: "Mastercard", w: 97, h: 60 },
  { src: "/img/pay-paypal.png", alt: "PayPal", w: 146, h: 44 },
  { src: "/img/pay-visa.png", alt: "Visa", w: 112, h: 39 },
];

/* Every footer link goes to kiraai.ai. */
const COLS: { title: string; links: string[] }[] = [
  { title: "Our Company", links: ["About Us", "Newsroom", "Blog", "Careers"] },
  { title: "Support", links: ["Heart Rate Monitoring", "My Orders", "Support Center", "Contact"] },
  { title: "Partner With Us", links: ["For Organizations"] },
  { title: "Connect", links: ["Instagram", "TikTok", "X", "YouTube"] },
];

const LEGAL = ["Terms of Service", "Privacy Policy", "Consumer Health Privacy", "Security"];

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
            <h3>
              <span>Kira Band is</span> <span>sold on kiraai.ai</span>
            </h3>
            <p className="foot-lede">Check out with your Kira account and follow your order there.</p>
            <a className="foot-buy" href={KIRA_URL}>
              Buy now
            </a>
          </div>
          {COLS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h4>{c.title}</h4>
              {c.links.map((label) => (
                <a key={label} href={KIRA_URL}>
                  {label}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <div className="foot-bottom">
          <div>
            <nav className="foot-legal" aria-label="Legal">
              {LEGAL.map((label) => (
                <a key={label} href={KIRA_URL}>
                  {label}
                </a>
              ))}
            </nav>
            <p className="foot-copy">
              © 2026 Kira ASI Inc. All rights reserved. Kira, Kira ai and Kira Band are trademarks of Kira ASI Inc. and may not be used without permission. Health readings are for wellness reference and are not a medical device.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
