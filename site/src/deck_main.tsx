/**
 * Entry point for the pitch deck page (/deck/): mounts the example deck.
 *
 * @module deck_main
 * @example
 * ```html
 * <div id="root"></div>
 * <script type="module" src="/src/deck_main.tsx"></script>
 * ```
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/cinzel/latin-700.css";
import "./index.css";
import "@components/styles.css";
import { ExampleDeck } from "./deck/ExampleDeck";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ExampleDeck />
  </StrictMode>,
);
