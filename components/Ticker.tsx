const ITEMS: React.ReactNode[] = [
  <><b>22 g</b> on the wrist</>,
  <><b>1 GB</b> onboard storage</>,
  <><b>10 h</b> of audio, offline</>,
  <><b>1.2 h</b> magnetic fast charge</>,
  <><b>IP67</b> water and dust</>,
  <><b>160+</b> sport modes</>,
  <><b>iOS</b> and <b>Android</b></>,
  <><b>6</b> health metrics in 30 s</>,
];

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track" id="ticker">
        {/* rendered twice for a seamless loop */}
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
