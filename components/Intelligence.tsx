import BuyCard from "./BuyCard";
import PhoneScene from "./PhoneScene";

const Tick = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export default function Intelligence() {
  return (
    <section className="chapter" id="intelligence" aria-labelledby="int-h">
      <div className="wrap">
        <div className="head center">
          <p className="eyebrow rv">Intelligence</p>
          <h2 id="int-h" className="h2 rv d1">
            Minutes, written
            <br />
            before the meeting ends.
          </h2>
          <p className="lede rv d2">
            Every recording comes back as a transcript, a summary, a mind map and a to-do list. Pick a template, pick a language, press Generate.
          </p>
        </div>

        <PhoneScene />

        <div className="free rv">
          <div>
            <h3>
              AI-transcribed minutes.
              <br />
              <em>Free, forever.</em>
            </h3>
            <p>No membership. No annual fee. No hidden charges. Buy the band once and the intelligence comes with it, for as long as you wear it.</p>
          </div>
          <ul>
            <li>
              <Tick />
              No membership required
            </li>
            <li>
              <Tick />
              No time limit
            </li>
            <li>
              <Tick />
              Unlimited usage
            </li>
          </ul>
        </div>

        <BuyCard />
      </div>
    </section>
  );
}
