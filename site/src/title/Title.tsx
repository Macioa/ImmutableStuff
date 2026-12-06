/**
 * The "Immutable Stack" title: the rotating gradient text, tilted in 3D (straightens on hover),
 * with breathing letter-spacing, drifting outline echoes behind, glitch slices in front and rolling
 * scanlines. The effect layers are hidden copies of the text that breathe in step with it.
 *
 * @module title/Title
 * @example
 * ```tsx
 * <Title />
 * ```
 */
import "./title.css";

const TEXT = "Immutable Stack";
const LAYERS = ["echo a", "echo b", "glitch a", "glitch b"];

export const Title = () => (
  <div className="title-fx">
    {LAYERS.map((layer) => (
      <span key={layer} className={`immutable title-fx-layer ${layer}`} aria-hidden="true">
        {TEXT}
      </span>
    ))}
    <h1 className="immutable title-fx-text">{TEXT}</h1>
  </div>
);
