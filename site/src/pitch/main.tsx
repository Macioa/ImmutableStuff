/**
 * TEMPORARY entry for the pitch drafts: /pitch/ lists the five pitches and /pitch/<n>/ shows
 * pitch n as a deck of six alternative layouts. Winners move to the home page deck.
 *
 * @module pitch/main
 * @example
 * ```html
 * <div id="root" data-pitch="2"></div>
 * <script type="module" src="/src/pitch/main.tsx"></script>
 * ```
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/cinzel/latin-700.css";
import "@components/styles.css";
import "../index.css";
import { PitchPage, PitchIndex } from "./PitchPage";

const root = document.getElementById("root")!,
  pitch = Number(root.dataset.pitch);

createRoot(root).render(<StrictMode>{pitch ? <PitchPage pitch={pitch} /> : <PitchIndex />}</StrictMode>);
