/**
 * Temporary picker: ten treatments of the "Immutable Stack" title, each keeping the rotating
 * gradient and adding one technique (glow, extrusion, glitch...). Remove once one is chosen.
 *
 * @module title_lab/TitleLab
 * @example
 * ```tsx
 * <TitleLab />
 * ```
 */
import "./title_lab.css";

const VARIANTS = [
  "Neon glow pulse",
  "3D extrusion",
  "Outline echo",
  "Shine sweep",
  "Breathing tracking",
  "Glitch split",
  "Floor reflection",
  "Ruled small caps",
  "Perspective tilt",
  "Holo scanlines",
];

// Sibling copies of the text, each one effect layer; they breathe in step with the title
const LAYERS = ["echo a", "echo b", "glitch a", "glitch b"];

/** 11: glitch (6) + scanlines (10) + tilt (9) + breathing (5) + outline echo (3), layered. */
const Combined = () => (
  <div className="title-lab-item">
    <span className="title-lab-num">11. Combo: 6 + 10 + 9 + 5 + 3</span>
    <div className="tv11">
      {LAYERS.map((layer) => (
        <span key={layer} className={`immutable tv11-layer ${layer}`} aria-hidden="true">
          {TEXT}
        </span>
      ))}
      <h2 className="immutable tv11-text">{TEXT}</h2>
    </div>
  </div>
);

const TEXT = "Immutable Stack";

export const TitleLab = () => (
  <section className="title-lab" aria-label="Title style picker">
    {VARIANTS.map((name, i) => (
      <div key={name} className="title-lab-item">
        <span className="title-lab-num">
          {i + 1}. {name}
        </span>
        <h2 className={`immutable tv${i + 1}`} data-text={TEXT}>
          {TEXT}
        </h2>
      </div>
    ))}
    <Combined />
  </section>
);
