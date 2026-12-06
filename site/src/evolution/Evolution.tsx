/**
 * The landing page's animated evolution canvas: mounts the Rive player into its host element.
 *
 * @module evolution/Evolution
 * @example
 * ```tsx
 * import { Evolution } from "./evolution/Evolution";
 * <Evolution />;
 * ```
 */
import "./evolution.css";

// The animation runtime loads after first paint. Used as a callback ref: returns a stop function.
const loadEvolution = (host: HTMLElement | null) => {
  const abort = new AbortController(),
    started = import("./player").then(({ startEvolution }) =>
      abort.signal.aborted ? undefined : startEvolution(host),
    );
  return () => {
    abort.abort();
    void started.then((stop) => stop?.());
  };
};

export const Evolution = () => (
  <div
    className="evolution"
    role="img"
    tabIndex={0}
    aria-label="Evolution from a slime mold to the Immutable Stack logo. Left and right arrows step through it."
    ref={loadEvolution}
  >
    <canvas />
  </div>
);
