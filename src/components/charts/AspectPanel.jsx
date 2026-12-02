import { P_SYM, P_COL } from '../../data/astrology/planets.js';
import { getAspectSymbolism } from '../../data/symbolism/aspectSymbolism.js';
import { getPairSymbolism } from '../../data/symbolism/pairSymbolism.js';
import { PLANET_SYMBOLISM } from '../../data/symbolism/planetSymbolism.js';
import { getPlanetInSign } from '../../data/symbolism/planetInSign.js';
import { getPlanetInHouse } from '../../data/symbolism/planetInHouse.js';
import { terse } from '../../data/symbolism/terse.js';

const ordinal = n => n + (["th","st","nd","rd"][((n % 100) - 20) % 10] || ["th","st","nd","rd"][n % 100] || "th");
const ADJ = { Conjunction: "conjunct", Opposition: "opposite", Trine: "trine", Square: "square",
  Sextile: "sextile", Quincunx: "quincunx", Semisquare: "semisquare", Sesquiquadrate: "sesquiquadrate" };
const firstSentence = s => (s || "").split(/(?<=\.)\s/)[0];
const energies = p => (PLANET_SYMBOLISM[p]?.energies || []).slice(0, 3).join(", ");

// How the body in focus joins everything it touches. Every line is drawn from
// SGE's own symbolic records (aspects, pairs, bodies in sign and house); nothing is generic.
export default function AspectPanel({ reading, onClose }) {
  if (!reading) return null;
  const { planet, deg, sign, house } = reading;
  const asps = [...reading.aspects].sort((a, b) => a.orb - b.orb);
  const inSign = terse(getPlanetInSign(planet, sign));
  const inHouse = house ? terse(getPlanetInHouse(planet, house)) : "";
  return (
    <section className="sge-aspanel" aria-live="polite" aria-label={`${planet}: how it joins the other bodies`}>
      <header className="sge-aspanel-head">
        <span className="sge-aspanel-glyph" style={{ color: P_COL[planet] }}>{P_SYM[planet]}</span>
        <div>
          <b>{planet}</b> at {deg}° {sign}{house ? <>, {ordinal(house)} house</> : null}
          {(inSign || inHouse) && <div className="sge-aspanel-sub">{[inSign && `in ${sign}: ${inSign}`, inHouse && `in the ${ordinal(house)}: ${inHouse}`].filter(Boolean).join(" — ")}</div>}
        </div>
        {reading.pinned && onClose && <button type="button" className="sge-chip" onClick={onClose} aria-label="Clear selection">Clear</button>}
      </header>
      {asps.length === 0 && <p className="sge-aspanel-none">No aspect or conjunction inside the orbs in use.</p>}
      <ul className="sge-aspanel-list">
        {asps.map(a => {
          const rec = getAspectSymbolism(a.name);
          const pair = getPairSymbolism(planet, a.other);
          return (
            <li key={a.other + a.name} className={a.major ? "" : "is-minor"}>
              <div className="sge-aspanel-row">
                <span style={{ color: a.col }} className="sge-aspanel-sym">{a.sym}</span>
                <span><b style={{ color: P_COL[a.other] }}>{P_SYM[a.other]} {a.other}</b>{" "}
                  <span style={{ color: a.col }}>{ADJ[a.name]}</span>
                  {!a.major && <em className="sge-aspanel-tag"> minor</em>}</span>
                <span className="sge-aspanel-orb">orb {Number(a.orb).toFixed(1)}° of {a.angle}°</span>
              </div>
              <div className="sge-aspanel-where">{a.other} at {a.deg}° {a.sign}{a.house ? `, ${ordinal(a.house)} house` : ""}
                {a.sign === sign ? " (same sign)" : ""}{a.house && a.house === house ? " (same house)" : ""}</div>
              <div className="sge-aspanel-how">
                {rec?.energies?.length ? <>{a.name}: <i>{rec.energies.slice(0, 3).join(", ")}</i>. </> : null}
                {pair ? firstSentence(pair.plain) : (energies(planet) && energies(a.other) ? `${planet} (${energies(planet)}) meets ${a.other} (${energies(a.other)}).` : "")}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="sge-aspanel-src">From SGE's own symbolic records.{" "}
        <a className="sge-reading-link" href={`#symbols/${encodeURIComponent(`planet:${planet === "Node" ? "Rahu" : planet}`)}`}>Its symbols</a></p>
    </section>
  );
}
