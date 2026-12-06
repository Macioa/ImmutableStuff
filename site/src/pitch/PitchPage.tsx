/**
 * TEMPORARY pitch draft pages. PitchPage shows one pitch's six layouts in a Deck, with a fixed
 * switcher between pitches; the pointer's position is fed to every slide as --mx / --my (-1..1)
 * for the layouts that tilt or drift with the mouse. PitchIndex links to all five.
 *
 * @module pitch/PitchPage
 * @example
 * ```tsx
 * <PitchPage pitch={3} />
 * ```
 */
import { useEffect, type ReactNode } from "react";
import { Deck } from "../deck/Deck";
import { PITCHES } from "./content";
import { ToolkitSlides } from "./ToolkitSlides";
import { EvolutionSlides } from "./EvolutionSlides";
import { OwnershipSlides } from "./OwnershipSlides";
import { SecureSlides } from "./SecureSlides";
import { FoundationSlides } from "./FoundationSlides";
import "./pitch.css";

const SLIDES: Record<number, () => ReactNode> = {
  1: ToolkitSlides,
  2: EvolutionSlides,
  3: OwnershipSlides,
  4: SecureSlides,
  5: FoundationSlides,
};

// Pointer position as -1..1 on the root, rAF-throttled; touch screens keep 0 (centred)
const usePointerVars = () =>
  useEffect(() => {
    const state = { frame: 0, x: 0, y: 0 },
      style = document.documentElement.style,
      move = (event: PointerEvent) => {
        state.x = (event.clientX / window.innerWidth) * 2 - 1;
        state.y = (event.clientY / window.innerHeight) * 2 - 1;
        if (state.frame || event.pointerType !== "mouse") return;
        state.frame = requestAnimationFrame(() => {
          state.frame = 0;
          style.setProperty("--mx", state.x.toFixed(3));
          style.setProperty("--my", state.y.toFixed(3));
        });
      };
    window.addEventListener("pointermove", move, { passive: true });
    return () => (window.removeEventListener("pointermove", move), cancelAnimationFrame(state.frame));
  }, []);

const Switcher = ({ pitch }: { pitch: number }) => (
  <nav className="pitch-switcher" aria-label="Pitch drafts">
    <a href="../">All</a>
    {PITCHES.map(({ n, short }) => (
      <a key={n} href={`../${n}/`} aria-current={n === pitch ? "page" : undefined} title={short}>
        {n}
      </a>
    ))}
  </nav>
);

export const PitchPage = ({ pitch }: { pitch: number }) => {
  const Slides = SLIDES[pitch] ?? ToolkitSlides;
  usePointerVars();
  return (
    <>
      <Switcher pitch={pitch} />
      <Deck label={`Pitch ${pitch} drafts`}>
        <Slides />
      </Deck>
    </>
  );
};

export const PitchIndex = () => (
  <main className="pitch-index">
    <h1>Pitch drafts</h1>
    <p>Six layouts per pitch. Pick the best; they move to the home page deck.</p>
    <ol>
      {PITCHES.map(({ n, title, short }) => (
        <li key={n}>
          <a href={`./${n}/`}>
            <span>{short}</span>
            {title}
          </a>
        </li>
      ))}
    </ol>
  </main>
);
