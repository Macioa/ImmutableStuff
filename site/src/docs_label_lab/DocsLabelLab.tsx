/**
 * Temporary picker: ten treatments of the "Docs" label beside the docs button, stacked under it
 * so they can be compared in place (hover each too). Remove once one is chosen.
 *
 * @module docs_label_lab/DocsLabelLab
 * @example
 * ```tsx
 * <DocsLabelLab />
 * ```
 */
import "./docs_label_lab.css";

const NAMES = [
  "Brand gradient",
  "Neon glow",
  "Hollow outline",
  "Brand-ring chip",
  "Display + rule",
  "Terminal",
  "Glitch",
  "Arrow reveal",
  "Holo scanlines",
  "Split tone",
];

export const DocsLabelLab = () => (
  <aside className="dl-lab" aria-label="Docs label picker">
    {NAMES.map((name, i) => (
      <div key={name} className="dl-row" title={name}>
        <span className="dl-num">{i + 1}</span>
        <span className={`dl dl${i + 1}`} data-text="Docs">
          {i === 5 ? "./docs" : "Docs"}
        </span>
      </div>
    ))}
    {/* 11: split tone (10) + drifting gradients (1) + neon glow (2) + glitch (7) */}
    <div className="dl-row" title="Combo: 1 + 2 + 7 + 10">
      <span className="dl-num">11</span>
      <span className="dl dl11" data-text="Docs">
        <span className="dl11-do">Do</span>
        <span className="dl11-cs">cs</span>
      </span>
    </div>
  </aside>
);
