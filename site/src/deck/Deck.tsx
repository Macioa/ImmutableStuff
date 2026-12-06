/**
 * Pitch deck utility. <Deck> is a full-window scroller whose <Slide>s each fill the browser; when
 * scrolling settles, the nearest slide is pulled toward centre: fully when close, more gently the
 * further away it is. Pulls repeat each time scrolling settles, so any position ends on a slide. Each slide carries --p (-1 above centre ... 0 centred ...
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
// Distance in viewport heights: inside FULL_SNAP the slide centres in one pull; further out each
// pull covers less of the gap, down to MIN_PULL halfway between slides, so it never yanks
const FULL_SNAP = 0.08;
const MIN_PULL = 0.3;
const HALF = 0.5;

const pullStrength = (distance: number) =>
  distance <= FULL_SNAP
    ? 1
    : Math.max(MIN_PULL, 1 - ((distance - FULL_SNAP) / (HALF - FULL_SNAP)) * (1 - MIN_PULL));

const snapNearest = (deck: HTMLElement) => {
  const viewport = deck.clientHeight,
    slides = [...deck.querySelectorAll<HTMLElement>(".deck-slide")],
    nearest = slides.reduce<HTMLElement | undefined>(
      (best, slide) =>
        !best || Math.abs(progress(slide, viewport)) < Math.abs(progress(best, viewport)) ? slide : best,
      undefined,
    ),
    box = nearest?.getBoundingClientRect(),
    // Slides taller than the window line up their top edge instead of their centre
    offset = !box ? 0 : box.height > viewport ? box.top : box.top + box.height / 2 - viewport / 2,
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
      state = { frame: 0, settle: 0 },
      // A pull's own scrolling settles into the next, smaller pull until the slide is centred
      settle = () => deck && snapNearest(deck),
      // scrollend fires once a wheel, drag or smooth pull has fully finished; older browsers
      // without it fall back to a quiet-period timer
      hasScrollEnd = "onscrollend" in window,
      schedule = () => {
        if (!hasScrollEnd) window.clearTimeout(state.settle);
        if (!hasScrollEnd) state.settle = window.setTimeout(settle, SETTLE_MS);
        if (state.frame) return;
        state.frame = requestAnimationFrame(() => ((state.frame = 0), deck && paint(deck)));
      };
    if (!deck) return;
    paint(deck);
    deck.addEventListener("scroll", schedule, { passive: true });
    deck.addEventListener("scrollend", settle);
    window.addEventListener("resize", schedule);
    return () => {
      deck.removeEventListener("scroll", schedule);
      deck.removeEventListener("scrollend", settle);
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
