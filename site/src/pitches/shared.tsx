/**
 * Small pieces shared by the pitch slides: the pointer hook that feeds --mx / --my (-1..1) to the
 * page for mouse parallax, a typed CSS-variable helper and the layout tag used on draft pages.
 *
 * @module pitches/shared
 * @example
 * ```tsx
 * usePointerVars();
 * <span style={vars({ "--i": 2 })} />
 * ```
 */
import { useEffect, type CSSProperties } from "react";
import "./pitches.css";

export const vars = (values: Record<string, number | string>) => values as CSSProperties;

export const Tag = ({ children }: { children: string }) => <span className="layout-tag">{children}</span>;

// Pointer position as -1..1 on the root, rAF-throttled; touch screens keep 0 (centred)
export const usePointerVars = () =>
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
