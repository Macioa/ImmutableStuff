/**
 * TEMPORARY design options for pitch 5, "Strong foundations". Every option is built on pillars or
 * foundations and carries all four points as written; they differ in page design and parallax.
 *
 * @module select/FoundationOptions
 * @example
 * ```tsx
 * <Deck><FoundationOptions /></Deck>
 * ```
 */
import { Slide } from "../deck/Deck";
import { FOUNDATIONS } from "../pitches/content";
import { Tag, vars } from "../pitches/shared";
import "./foundation_options.css";

const { headline, points } = FOUNDATIONS;

const NUMERALS = ["I", "II", "III", "IV"];

// A: a temple: four columns rise under the pediment, each point on a plaque at its foot
const Temple = () => (
  <Slide className="fo2-a" label="Option A">
    <div className="fo2-temple">
      <h2 className="fo2-pediment pitch-head">{headline}</h2>
      <div className="fo2-colonnade">
        {points.map((point, i) => (
          <div key={point} className="fo2-bay" style={vars({ "--i": i })}>
            <span className="fo2-column" aria-hidden="true">
              <i className="cap" />
              <i className="shaft" />
              <i className="foot" />
            </span>
            <p className="fo2-plaque">{point}</p>
          </div>
        ))}
      </div>
      <span className="fo2-stylobate" aria-hidden="true" />
    </div>
    <Tag>5A · Temple: columns rise under the pediment</Tag>
  </Slide>
);

// B: pillar-shaped panels, each point carved into its shaft; the entablature lands on top
const Carved = () => (
  <Slide className="fo2-b" label="Option B">
    <h2 className="fo2-entablature pitch-head">{headline}</h2>
    <div className="fo2-pillars">
      {points.map((point, i) => (
        <article key={point} className="fo2-pillar" style={vars({ "--i": i })}>
          <span className="fo2-numeral">{NUMERALS[i]}</span>
          <p>{point}</p>
        </article>
      ))}
    </div>
    <span className="fo2-ground" aria-hidden="true" />
    <Tag>5B · Carved pillars: staggered rise, entablature drops</Tag>
  </Slide>
);

// C: a blueprint elevation that draws itself in, the points as callouts on each column
const Elevation = () => (
  <Slide className="fo2-c" label="Option C">
    <header className="fo2-c-head">
      <p className="fo2-c-sheet">Elevation · Sheet A-05</p>
      <h2 className="pitch-head">{headline}</h2>
    </header>
    <div className="fo2-drawing">
      <svg viewBox="0 0 400 220" aria-hidden="true">
        <path className="draw" d="M20 70 L200 20 L380 70 Z" />
        <path className="draw" d="M20 70 H380 V84 H20 Z" />
        {[60, 147, 233, 320].map((x) => (
          <path key={x} className="draw" d={`M${x - 14} 84 H${x + 14} V92 H${x - 10} V188 H${x + 10} V92 M${x - 14} 188 H${x + 14} V196 H${x - 14} Z`} />
        ))}
        <path className="draw" d="M10 196 H390 V206 H10 Z" />
        <path className="dim" d="M10 214 H390 M10 210 V218 M390 210 V218" />
      </svg>
      {points.map((point, i) => (
        <p key={point} className="fo2-callout" style={vars({ "--i": i })}>
          <b>{NUMERALS[i]}</b>
          {point}
        </p>
      ))}
    </div>
    <Tag>5C · Blueprint: lines draw in, callouts slide</Tag>
  </Slide>
);

// D: a colonnade receding to a vanishing point that you walk into as you scroll; a marble floor
// with a meander border and a coffered ceiling travel with the columns
const Colonnade = () => (
  <Slide className="fo2-d" label="Option D">
    <div className="fo2-hall" aria-hidden="true">
      <span className="fo2-floor" />
      <span className="fo2-ceiling" />
      {[0, 1, 2, 3, 4].map((depth) => (
        <span key={depth} className="fo2-pair" style={vars({ "--z": depth })}>
          <i />
          <i />
        </span>
      ))}
    </div>
    <div className="fo2-d-copy">
      <h2 className="pitch-head hot">{headline}</h2>
      <ol>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ol>
    </div>
    <Tag>5D · Colonnade: floor, ceiling and columns travel together</Tag>
  </Slide>
);

// E: the four points as foundation stones laid under a pillared hall, alternating sides
const Stones = () => (
  <Slide className="fo2-e" label="Option E">
    <h2 className="pitch-head">{headline}</h2>
    <div className="fo2-hall-front" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <i key={i} />
      ))}
    </div>
    <div className="fo2-stones">
      {points.map((point, i) => (
        <p key={point} className="fo2-stone" style={vars({ "--i": i, "--s": i % 2 ? 1 : -1 })}>
          {point}
        </p>
      ))}
    </div>
    <Tag>5E · Foundation stones: slide in from alternate sides</Tag>
  </Slide>
);

// F: one great pillar assembled drum by drum, each drum a point, the headline as its capital
const Drums = () => (
  <Slide className="fo2-f" label="Option F">
    <div className="fo2-great">
      <h2 className="fo2-capital pitch-head">{headline}</h2>
      {points.map((point, i) => (
        <p key={point} className="fo2-drum" style={vars({ "--i": i })}>
          {point}
        </p>
      ))}
      <span className="fo2-plinth" aria-hidden="true" />
    </div>
    <Tag>5F · Great pillar: drums stack into place</Tag>
  </Slide>
);

export const FoundationOptions = () => (
  <>
    <Temple />
    <Carved />
    <Elevation />
    <Colonnade />
    <Stones />
    <Drums />
  </>
);
