/**
 * TEMPORARY design options for pitch 2, "Simple start with an EVOLUTIONARY path forward". Every
 * option shows the same architecture animation (public/architecture_evolution.svg) and all seven
 * points as written, "pop-off" included; they differ in page design and parallax.
 *
 * @module select/EvolutionOptions
 * @example
 * ```tsx
 * <Deck><EvolutionOptions /></Deck>
 * ```
 */
import { Slide } from "../deck/Deck";
import { EVOLUTION } from "../pitches/content";
import { Tag, vars } from "../pitches/shared";
import "./evolution_options.css";

// The pages sit at /select/2/, two folders below the site root
const ANIMATION = "../../architecture_evolution.svg";

const { points } = EVOLUTION;

// The headline with its capitalised word set apart
const [BEFORE, AFTER] = EVOLUTION.headline.split("EVOLUTIONARY");

const Headline = ({ className = "" }: { className?: string }) => (
  <h2 className={`pitch-head ev2-head ${className}`}>
    {BEFORE}
    <em>EVOLUTIONARY</em>
    {AFTER}
  </h2>
);

const Animation = ({ className = "" }: { className?: string }) => (
  <img
    className={`ev2-anim ${className}`}
    src={ANIMATION}
    alt="Client - Server, then Clustered, then Cloud, Micro, or Dedicated Queues and APIs"
  />
);

const Points = ({ className = "", from = 0, to = points.length }: { className?: string; from?: number; to?: number }) => (
  <ul className={`ev2-points ${className}`}>
    {points.slice(from, to).map((point, i) => (
      <li key={point} style={vars({ "--i": from + i })}>
        {point}
      </li>
    ))}
  </ul>
);

// A: a blueprint split: animation framed left, the points rise in a staggered column right
const Blueprint = () => (
  <Slide className="ev2-a" label="Option A">
    <div className="ev2-a-frame">
      <Animation />
    </div>
    <div className="ev2-a-copy">
      <Headline />
      <Points className="numbered" />
    </div>
    <Tag>2A · Blueprint split: points rise in sequence</Tag>
  </Slide>
);

// B: the animation fills the window and settles from a zoom; copy floats on a glass card
const Backdrop = () => (
  <Slide className="ev2-b" label="Option B">
    <Animation className="ev2-b-bg" />
    <div className="ev2-b-card pitch-glass">
      <Headline />
      <Points />
    </div>
    <Tag>2B · Backdrop: background zoom, card lifts</Tag>
  </Slide>
);

// C: headline over the animation, points flanking it and drifting in from opposite sides
const Flanked = () => (
  <Slide className="ev2-c" label="Option C">
    <Headline className="hot" />
    <div className="ev2-c-row">
      <Points className="left" to={4} />
      <Animation />
      <Points className="right" from={4} />
    </div>
    <Tag>2C · Flanked: columns converge from both sides</Tag>
  </Slide>
);

// D: the animation in a 3D frame that tilts with pointer and scroll; points as tiles below
const Tilted = () => (
  <Slide className="ev2-d" label="Option D">
    <Headline />
    <div className="ev2-d-stage">
      <Animation />
    </div>
    <Points className="tiles" />
    <Tag>2D · Tilt: 3D frame follows pointer, tiles fade up</Tag>
  </Slide>
);

// E: the points as a timeline whose line draws in; the animation counter-drifts beside it
const Timeline = () => (
  <Slide className="ev2-e" label="Option E">
    <div className="ev2-e-copy">
      <Headline />
      <Points className="timeline" />
    </div>
    <Animation className="ev2-e-anim" />
    <Tag>2E · Timeline: line draws, animation counter-drifts</Tag>
  </Slide>
);

// F: EVOLUTIONARY as giant outline type sliding behind; animation and points in two panes
const Outline = () => (
  <Slide className="ev2-f" label="Option F">
    <span className="ev2-f-word" aria-hidden="true">
      EVOLUTIONARY
    </span>
    <Headline />
    <div className="ev2-f-panes">
      <Animation />
      <Points className="pane pitch-glass" />
    </div>
    <Tag>2F · Outline: giant word slides behind</Tag>
  </Slide>
);

export const EvolutionOptions = () => (
  <>
    <Blueprint />
    <Backdrop />
    <Flanked />
    <Tilted />
    <Timeline />
    <Outline />
  </>
);
