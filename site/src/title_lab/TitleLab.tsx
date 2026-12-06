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
  </section>
);
