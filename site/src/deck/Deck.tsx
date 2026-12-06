/**
 * Pitch deck utility. <Deck> is a full-window scroller of <Slide>s. Every slide is exactly the
 * window's size: Slide forces its height (with !important, from code) so no stylesheet or content
 * can make a page taller or shorter. When scrolling stops, the deck pulls toward the nearest slide:
 * fully when close, more gently further out, repeating until it rests exactly on a slide. It never
 * rests between slides.
 *
 * Each slide carries --p (-1 above centre ... 0 centred ... 1 below) and --a (its absolute value)
 * as CSS variables, and every <Layer> turns those into its own parallax effect, scaled by its
 * depth. Slides alternate between two close background tones.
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
import { useEffect, useRef, type CSSProperties, type ReactNode, type RefCallback } from "react";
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
// rarely triggers it. Instead, once scrolling stops, pull toward the nearest slide.
// Quiet period that counts as stopped; also the fallback where scrollend is missing.
const SETTLE_MS = 180;
// Distance in viewport heights: inside FULL_SNAP the slide centres in one pull; further out each
// pull covers less of the gap, down to MIN_PULL halfway between slides, so it never yanks
const FULL_SNAP = 0.08;
const MIN_PULL = 0.3;
const HALF = 0.5;

const pullStrength = (distance: number) =>
  distance <= FULL_SNAP
    ? 1
    : Math.max(MIN_PULL, 1 - ((distance - FULL_SNAP) / (HALF - FULL_SNAP)) * (1 - MIN_PULL));

// Every slide is one window tall, so resting points are exact multiples of the window height
const restingPoint = (deck: HTMLElement) => {
  const viewport = deck.clientHeight,
    last = deck.scrollHeight - viewport;
  return Math.min(last, Math.round(deck.scrollTop / viewport) * viewport);
};

const snapNearest = (deck: HTMLElement) => {
  const viewport = deck.clientHeight,
    offset = restingPoint(deck) - deck.scrollTop,
    distance = Math.abs(offset),
    // Below a pixel, finish instantly so it never rests a hair off
    pull = distance < 1 ? 0 : offset * pullStrength(distance / viewport);
  if (distance < 0.5) return false;
  if (Math.abs(pull) < 1) deck.scrollTo({ top: restingPoint(deck), behavior: "instant" });
  else deck.scrollBy({ top: pull, behavior: "smooth" });
  return true;
};

// Slides are always exactly the window's size: set from code with !important, so it overrides
// any CSS a deck page brings. Content that does not fit is clipped, never grows the slide.
const WINDOW_SIZED = ["height", "min-height", "max-height"];

const forceWindowSize: RefCallback<HTMLElement> = (slide) => {
  if (!slide) return;
  WINDOW_SIZED.forEach((prop) => slide.style.setProperty(prop, "100%", "important"));
  slide.style.setProperty("overflow", "hidden", "important");
  slide.style.setProperty("box-sizing", "border-box", "important");
};

export const Deck = ({ children, label = "Pitch deck" }: { children: ReactNode; label?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  // One rAF-throttled scroll and resize listener paints every slide's position
  useEffect(() => {
    const deck = ref.current,
      state = { frame: 0, settle: 0 },
      // A pull's own scrolling settles into the next, smaller pull until the slide is centred
      settle = () => deck && snapNearest(deck),
      // scrollend fires once a wheel, drag or smooth pull has fully finished; the quiet-period
      // timer backs it up (and stands in where scrollend is missing), so no rest is ever missed
      schedule = () => {
        window.clearTimeout(state.settle);
        state.settle = window.setTimeout(settle, SETTLE_MS);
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
  <section ref={forceWindowSize} className={`deck-slide deck-${layout} ${className}`} aria-label={label}>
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
