import DesignStage from "./DesignStage";
import Moments from "./Moments";
import { SwatchButtons, SwatchName } from "./Swatches";

export default function Design() {
  return (
    <section className="chapter" id="design" aria-labelledby="design-h">
      <div className="wrap">
        <div className="design">
          <DesignStage />
          <div className="design-copy">
            <p className="eyebrow rv">Design</p>
            <h2 id="design-h" className="h2 rv d1">
              22 grams.
              <br />
              You&apos;ll forget it&apos;s on.
            </h2>
            <p className="lede rv d2">
              A woven nylon loop that breathes, a hook-and-loop closure that fits any wrist, and a sensor module thinner than a pencil. Three finishes: Graphite and Moss with a black module, Sand with gold.
            </p>
            <div className="swatches rv d3" role="group" aria-label="Colour">
              <SwatchButtons />
              <SwatchName className="sw-name" />
            </div>
            <div className="spec-mini rv d4">
              <div>
                <b>22 g</b>
                <span>Weight</span>
              </div>
              <div>
                <b>8.1 mm</b>
                <span>Thin</span>
              </div>
              <div>
                <b>IP67</b>
                <span>Sealed</span>
              </div>
            </div>
          </div>
        </div>

        <Moments />
      </div>
    </section>
  );
}
