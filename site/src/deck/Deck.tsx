/**
 * Pitch deck utility. <Deck> is a full-window scroller whose <Slide>s each fill the browser; when
 * scrolling settles, the nearest slide is pulled toward centre, fully when close and less the
 * further away it is (nothing past SNAP_RANGE). Each slide carries --p (-1 above centre ... 0 centred ...
 * 1 below) and --a (its absolute value) as CSS variables, and every <Layer> turns those into its
 * own parallax effect, scaled by its depth. Slides alternate between two close background tones.
 *
 * @module deck/Deck
 * @example
 * ```tsx
 * <Deck>
 *   <Slide layout="split">
 *     <Layer effect="rise" depth={0.4}><h2>Problem</h2></Layer>
 *     <Layer effect="drift" depth={-0.6}><img src={chart} alt="" /></Layer>
 *   </Slide>
 * </Deck>
 * ```
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import "./deck.css";

export type Effect = "rise" | "drift" | "zoom" | "spin" | "blur" | "tilt" | "fade";
export type Layout = "center" | "split" | "grid";

// Distance of a slide's centre from the viewport's centre, in viewport heights, clamped to ±1
const progress = (slide: HTMLElement, viewport: number) => {
  const box = slide.getBoundingClientRect(),
    p = (box.top + box.height / 2 - viewport / 2) / viewport;
  return Math.max(-1, Math.min(1, p));
};

const paint = (deck: HTMLElement) => {
  const viewport = deck.clientHeight;
  deck.querySelectorAll<HTMLElement>(".deck-slide").forEach((slide) => {
    const p = progress(slide, viewport);
    slide.style.setProperty("--p", p.toFixed(4));
    slide.style.setProperty("--a", Math.abs(p).toFixed(4));
  });
};

// Browsers' CSS proximity snapping only engages very close to a snap point, so wheel scrolling
// rarely triggers it. Instead, once scrolling settles, pull the nearest slide toward centre.
const SETTLE_MS = 140;
// Distances in viewport heights: inside FULL_SNAP the slide centres; the pull then fades to
// nothing at SNAP_RANGE, so free scrolling between slides stays easy
const FULL_SNAP = 0.08;
const SNAP_RANGE = 0.3;
// The pull's own smooth scroll must not settle into another pull
const PULL_MS = 700;

const pullStrength = (distance: number) =>
  Math.max(0, Math.min(1, (SNAP_RANGE - distance) / (SNAP_RANGE - FULL_SNAP)));

const snapNearest = (deck: HTMLElement) => {
  const viewport = deck.clientHeight,
    slides = [...deck.querySelectorAll<HTMLElement>(".deck-slide")],
    nearest = slides.reduce<HTMLElement | undefined>(
      (best, slide) =>
        !best || Math.abs(progress(slide, viewport)) < Math.abs(progress(best, viewport)) ? slide : best,
      undefined,
    ),
    offset = nearest ? nearest.getBoundingClientRect().top + nearest.offsetHeight / 2 - viewport / 2 : 0,
    pull = offset * pullStrength(Math.abs(offset) / viewport);
  if (Math.abs(pull) < 2) return false;
  deck.scrollBy({ top: pull, behavior: "smooth" });
  return true;
};

export const Deck = ({ children, label = "Pitch deck" }: { children: ReactNode; label?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  // One rAF-throttled scroll and resize listener paints every slide's position
  useEffect(() => {
    const deck = ref.current,
      state = { frame: 0, settle: 0, pullingUntil: 0 },
      settle = () => {
        if (deck && snapNearest(deck)) state.pullingUntil = Date.now() + PULL_MS;
      },
      schedule = () => {
        window.clearTimeout(state.settle);
        if (Date.now() > state.pullingUntil) state.settle = window.setTimeout(settle, SETTLE_MS);
        if (state.frame) return;
        state.frame = requestAnimationFrame(() => ((state.frame = 0), deck && paint(deck)));
      };
    if (!deck) return;
    paint(deck);
    deck.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      deck.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(state.frame);
      window.clearTimeout(state.settle);
    };
  }, []);

  return (
    <div ref={ref} className="deck" role="region" aria-label={label} tabIndex={0}>
      {children}
    </div>
  );
};

export const Slide = ({
  children,
  layout = "center",
  className = "",
  label,
}: {
  children: ReactNode;
  layout?: Layout;
  className?: string;
  label?: string;
}) => (
  <section className={`deck-slide deck-${layout} ${className}`} aria-label={label}>
    {children}
  </section>
);

export const Layer = ({
  children,
  effect = "rise",
  depth = 0.5,
  className = "",
}: {
  children?: ReactNode;
  effect?: Effect;
  /** How strongly the layer reacts; negative reverses the direction. */
  depth?: number;
  className?: string;
}) => (
  <div
    className={`deck-layer ${className}`}
    data-effect={effect}
    style={{ "--depth": depth } as CSSProperties}
  >
    {children}
  </div>
);
