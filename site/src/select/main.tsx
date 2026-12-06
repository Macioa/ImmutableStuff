/**
 * TEMPORARY entry for the design options of pitches 2 and 5 (/select/2/, /select/5/): each is a
 * deck of six options; the pick replaces that pitch's placeholder on the home page.
 *
 * @module select/main
 * @example
 * ```html
 * <div id="root" data-pitch="5"></div>
 * <script type="module" src="/src/select/main.tsx"></script>
 * ```
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/cinzel/latin-700.css";
import "@components/styles.css";
import "../index.css";
import { Deck } from "../deck/Deck";
import { usePointerVars } from "../pitches/shared";
import { EvolutionOptions } from "./EvolutionOptions";
import { FoundationOptions } from "./FoundationOptions";

const root = document.getElementById("root")!,
  pitch = root.dataset.pitch;

const Options = () => {
  usePointerVars();
  return (
    <>
      <nav className="pitch-switcher" aria-label="Pitch options">
        <a href="../../">Home</a>
        <a href="../2/" aria-current={pitch === "2" ? "page" : undefined}>
          2
        </a>
        <a href="../5/" aria-current={pitch === "5" ? "page" : undefined}>
          5
        </a>
      </nav>
      <Deck label={`Pitch ${pitch} options`}>{pitch === "5" ? <FoundationOptions /> : <EvolutionOptions />}</Deck>
    </>
  );
};

createRoot(root).render(
  <StrictMode>
    <Options />
  </StrictMode>,
);
