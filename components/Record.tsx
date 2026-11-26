import Image from "next/image";
import { Transcript, WaveCanvas, WaveTime } from "./RecordLive";

export default function Record() {
  return (
    <section className="chapter" id="record" aria-labelledby="record-h">
      <div className="wrap">
        <div className="head center">
          <p className="eyebrow rv">Record</p>
          <h2 id="record-h" className="h2 rv d1">
            One press.
            <br />
            Nothing missed.
          </h2>
          <p className="lede rv d2">
            Press the side key and Kira Band starts listening. In the boardroom, on the run, at 30,000 feet. No phone. No signal. No setup.
          </p>
        </div>

        <div className="wave-stage rv" aria-label="Live recording demonstration">
          <div className="wave-top">
            <span className="tag">
              <i />
              Recording · Boardroom 4
            </span>
            <WaveTime />
          </div>
          <WaveCanvas />
          <Transcript />
        </div>

        <div className="feats">
          <article className="feat rv">
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
                <path d="M5 11a7 7 0 0 0 14 0M12 18v3M2.5 7.5a10 10 0 0 0 0 7M21.5 7.5a10 10 0 0 1 0 7" />
              </svg>
            </div>
            <h3>Hears the whole room</h3>
            <p>
              Long-distance pickup and on-device AI noise reduction keep the speaker at the far end of the table as clear as the one beside you. Sit anywhere.
            </p>
          </article>
          <article className="feat rv d1">
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="3" />
                <path d="M8 9h8M8 13h5" />
                <path d="M2 2l20 20" opacity=".5" />
              </svg>
            </div>
            <div className="num">
              1 GB<small>≈ 10 h AUDIO</small>
            </div>
            <h3>Works with nothing else</h3>
            <p>
              Dedicated flash memory stores ten hours of high-quality audio on the band itself. No phone, no internet, no deleting old recordings to make room.
            </p>
          </article>
          <article className="feat rv d2">
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
              </svg>
            </div>
            <div className="num">
              1.2 h<small>TO FULL</small>
            </div>
            <h3>Records while it charges</h3>
            <p>
              Magnetic fast charging fills the 220 mAh cell over a coffee, and recording never stops while it&apos;s plugged in. Built for the all-day offsite.
            </p>
          </article>
        </div>

        <figure className="room rv">
          <Image
            src="/img/life-room.webp"
            alt="A presenter addresses a seated audience in a wood-panelled meeting room; several attendees wear Kira Band"
            width={1200}
            height={780}
            sizes="(max-width:1180px) 100vw, 1084px"
          />
          <figcaption className="cap">
            <h3>Sit anywhere. Capture everyone.</h3>
            <p>From the back row of the all-hands to a two-person trade talk, the recording lives on your wrist, not in the middle of the table.</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
