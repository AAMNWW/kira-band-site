import Image from "next/image";
import SleepMetric from "./SleepMetric";

function sparkPaths(data: number[]) {
  const W = 110,
    H = 36,
    pad = 3;
  const min = Math.min(...data),
    max = Math.max(...data);
  const pts = data.map((v, i) => [i * (W / (data.length - 1)), H - pad - ((v - min) / (max - min || 1)) * (H - pad * 2)]);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  return { line, area: `${line} L${W} ${H} L0 ${H} Z`, last: pts[pts.length - 1] };
}

function Spark({ data }: { data: number[] }) {
  const { line, area, last } = sparkPaths(data);
  return (
    <svg viewBox="0 0 110 36" preserveAspectRatio="none" aria-hidden="true">
      <path className="sa" d={area} />
      <path className="sp" d={line} />
      <circle cx={last[0]} cy={last[1]} r="3" fill="var(--led-ink)" />
    </svg>
  );
}

function Bars({ data }: { data: number[] }) {
  const max = Math.max(...data);
  return (
    <div className="bars" aria-hidden="true">
      {data.map((v, i) => (
        <i
          key={i}
          className={v === max ? "hi" : undefined}
          style={{ height: `${((v / max) * 100).toFixed(0)}%`, transitionDelay: `${i * 40}ms` }}
        />
      ))}
    </div>
  );
}

type M = { label: string; val: React.ReactNode; d: string; spark?: number[]; bars?: number[] };

const METRICS: M[] = [
  { label: "Heart rate", val: <>72<small>BPM</small></>, d: "", spark: [72, 74, 71, 78, 84, 80, 76, 73, 70, 72, 75, 79, 77, 74, 72] },
  { label: "Blood oxygen", val: <>98<small>%</small></>, d: "d1", spark: [97, 98, 98, 97, 98, 99, 98, 98, 97, 98, 98, 99, 98, 98, 98] },
  { label: "Blood pressure", val: <>118/76<small>mmHg</small></>, d: "d2", bars: [30, 42, 38, 55, 48, 36, 40, 62, 44, 38, 34, 46, 52, 40, 36, 30, 28, 34] },
  { label: "Stress", val: <>32<small>LOW</small></>, d: "d3", bars: [20, 26, 22, 30, 48, 36, 28, 24, 22, 26, 30, 34, 28, 22, 20, 18, 22, 24] },
  { label: "HRV", val: <>66<small>MS</small></>, d: "d2", spark: [58, 61, 60, 64, 66, 63, 67, 70, 68, 66, 65, 69, 71, 68, 66] },
  { label: "Mood", val: "Positive", d: "d3", bars: [40, 52, 48, 60, 58, 50, 54, 66, 62, 58, 56, 64, 70, 66, 62, 60, 64, 68] },
];

export default function Health() {
  return (
    <section className="chapter" id="health" aria-labelledby="health-h">
      <div className="wrap">
        <div className="head center">
          <p className="eyebrow rv">Health</p>
          <h2 id="health-h" className="h2 rv d1">
            Your body is in
            <br />
            the meeting too.
          </h2>
          <p className="lede rv d2">
            Heart rate, blood oxygen, blood pressure, stress, mood and HRV, tracked around the clock. One tap measures all six in thirty seconds.
          </p>
        </div>

        <div className="health">
          <figure className="health-img rv">
            <Image
              src="/img/life-desk.webp"
              alt="A man in a suit writes at a desk; Kira Band sits on his wrist"
              width={690}
              height={1260}
              sizes="(max-width:900px) 100vw, 500px"
            />
            <figcaption className="cap">
              <b>Work–health balance</b>
              <span>Real-time stress reminders in long meetings prompt you to breathe, stand up, take a break.</span>
            </figcaption>
          </figure>

          <div className="metrics" id="metrics">
            {METRICS.map((m) => (
              <div key={m.label} className={`metric rv${m.d ? " " + m.d : ""}`}>
                <span className="lbl">
                  <i />
                  {m.label}
                </span>
                <span className="val">{m.val}</span>
                {m.spark ? <Spark data={m.spark} /> : <Bars data={m.bars!} />}
              </div>
            ))}
            <SleepMetric />
          </div>
        </div>

        <figure className="sensor rv">
          <Image
            src="/img/hero-band.webp"
            alt="The underside of the Kira Band module: an optical sensor window with four green LEDs lit, beside the magnetic charging contacts"
            width={1120}
            height={980}
            sizes="(max-width:860px) 100vw, 620px"
          />
          <figcaption>
            <p className="eyebrow">The sensor side</p>
            <h3 className="h3">Green light, read through the skin.</h3>
            <p>
              An optical array of LEDs and photodiodes measures blood flow at the wrist hundreds of times a second. From that one window: heart rate, blood oxygen, blood pressure and heart-rate variability. The two gold contacts beside it are the magnetic charger.
            </p>
          </figcaption>
        </figure>

        <div className="health-pts">
          <div className="pt rv">
            <b>24/7 monitoring</b>
            <p>Continuous readings catch abnormal data the moment it appears, not at your next check-up.</p>
          </div>
          <div className="pt rv d1">
            <b>Built for the red-eye</b>
            <p>AI sleep analysis and jet-lag-aware reminders keep business travellers steady across time zones.</p>
          </div>
          <div className="pt rv d2">
            <b>160+ sport modes</b>
            <p>Running, rowing, lifting, swimming. IP67 means the pool and the rain are both fine.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
