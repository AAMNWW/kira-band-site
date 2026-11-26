import Image from "next/image";

const SPECS: [string, string, string?][] = [
  ["Weight", "22 g"],
  ["Module", "44 × 25.9 × 8.1 mm", "1.73 × 1.01 × 0.31 in"],
  ["Strap", "Woven nylon, hook-and-loop, 260 mm", "Graphite · Moss · Sand"],
  ["Battery", "220 mAh", "Magnetic fast charge, 1.2 h to full · records while charging"],
  ["Storage", "1 GB flash", "About 10 hours of high-quality audio, offline"],
  ["Processor", "ATS 3085L"],
  ["Optical sensor", "VP60A2 + 9213", "Heart rate, blood oxygen, blood pressure, HRV"],
  ["Motion", "Six-axis LSM6DSOW", "160+ sport modes"],
  ["Water resistance", "IP67", "Dust-tight, immersion to 1 m for 30 min"],
  ["Audio", "HD recording, long-distance pickup", "AI noise reduction, multilingual transcription"],
  ["Compatibility", "iOS and Android", "Bluetooth to the Kira app"],
  ["In the box", "Kira Band, magnetic charging cable, quick-start guide"],
];

export default function Specs() {
  return (
    <section className="chapter" id="specs" aria-labelledby="specs-h">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow rv">Tech specs</p>
          <h2 id="specs-h" className="h2 rv d1">
            Small enough
            <br />
            to disappear.
          </h2>
        </div>
        <div className="specs">
          <figure className="dims rv">
            <Image
              src="/img/spec-views.webp"
              alt="Dimension photos: the strap seen from the front, 44 mm tall and 25.9 mm wide, and from the side, 8.1 mm thick, forming a 260 mm loop"
              width={910}
              height={475}
              sizes="(max-width:860px) 520px, 480px"
            />
            <Image
              src="/img/spec-strap.webp"
              alt="The strap laid flat from above and below, 260 mm long, showing the hook-and-loop fastener and the module's sensor window"
              width={1060}
              height={380}
              sizes="(max-width:860px) 520px, 480px"
            />
          </figure>
          <dl className="spec-table rv d1">
            {SPECS.map(([dt, dd, small]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>
                  {dd}
                  {small && <small>{small}</small>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
