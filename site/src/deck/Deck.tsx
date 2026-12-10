/**
 * Pitch deck utility. <Deck> is a full-window scroller of <Slide>s. Every slide is exactly the
 * window's size: Slide forces its height (with !important, from code) so no stylesheet or content
 * can make a page taller or shorter. When scrolling stops, the deck glides onto a slide in one
 * slow, eased motion that follows the reader's scroll direction: past a small nudge it carries
 * them on to the next slide instead of pulling them back. It never rests between slides, and any
 * wheel, touch or key input cancels the glide at once.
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
// rarely triggers it. Instead, once scrolling stops, glide onto a slide in one slow, eased motion
// (slow on purpose, so the parallax gets time to play), longer the further it has to go.
// Quiet period that counts as stopped; also the fallback where scrollend is missing.
const SETTLE_MS = 160;
const MIN_GLIDE_MS = 800;
const MAX_GLIDE_MS = 2400;
// The glide follows the reader's direction: once they have moved this share of a slide toward
// the next one, it carries them on instead of pulling them back. Smaller nudges settle back.
const COMMIT_SHARE = 0.15;
// Any of these from the reader cancels a glide at once, so it never fights their scrolling
const READER_INPUT = ["wheel", "touchstart", "pointerdown", "keydown"];
// Lifting the last finger hands the scroll back to the deck (a fling's momentum still runs first)
const TOUCH_UP = ["touchend", "touchcancel"];

// Which slide to rest on, from where the deck is and the way the reader last scrolled
// (1 down, -1 up, 0 unknown: nearest)
const targetSlide = (position: number, direction: number) => {
  const base = Math.floor(position),
    share = position - base;
  switch (direction) {
    case 1:
      return share > COMMIT_SHARE ? base + 1 : base;
    case -1:
      return share < 1 - COMMIT_SHARE ? base : base + 1;
    default:
      return Math.round(position);
  }
};

// Every slide is one window tall, so resting points are exact multiples of the window height
const restingPoint = (deck: HTMLElement, direction: number) => {
  const viewport = deck.clientHeight,
    last = deck.scrollHeight - viewport,
    slide = targetSlide(deck.scrollTop / viewport, direction);
  return Math.max(0, Math.min(last, slide * viewport));
};

// Slow start, slow finish: no jolt leaving the reader's stop or arriving on the slide
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

const glideMs = (distance: number, viewport: number) => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduced ? 0 : MIN_GLIDE_MS + (MAX_GLIDE_MS - MIN_GLIDE_MS) * Math.min(1, distance / viewport);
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

  // One rAF-throttled scroll listener paints every slide's position; when scrolling stops, a
  // single eased glide carries the deck onto the nearest slide
  useEffect(() => {
    const deck = ref.current,
      state = { frame: 0, settle: 0, glide: 0, lastTop: 0, direction: 0, touching: false },
      stopGlide = () => (cancelAnimationFrame(state.glide), (state.glide = 0)),
      // A finger on the screen owns the scroll: a pause mid-drag must not start a glide under it
      touchDown = () => ((state.touching = true), stopGlide()),
      touchUp = (event: Event) => {
        state.touching = (event as TouchEvent).touches.length > 0;
        if (!state.touching) schedule();
      },
      glide = () => {
        if (!deck || state.glide || state.touching) return;
        const from = deck.scrollTop,
          to = restingPoint(deck, state.direction),
          duration = glideMs(Math.abs(to - from), deck.clientHeight),
          start = performance.now(),
          step = (now: number) => {
            const t = duration ? Math.min(1, (now - start) / duration) : 1;
            deck.scrollTo({ top: from + (to - from) * easeInOutCubic(t), behavior: "instant" });
            // Parallax in the same frame as the move, not one frame behind it
            paint(deck);
            state.glide = t < 1 ? requestAnimationFrame(step) : 0;
          };
        if (Math.abs(to - from) < 0.5) return;
        state.glide = requestAnimationFrame(step);
      },
      // scrollend fires once a wheel, drag or fling has fully finished; the quiet-period timer
      // backs it up (and stands in where scrollend is missing), so no stop is ever missed
      // Only the reader's own scrolling sets the direction, never the glide's
      track = () => {
        const top = deck?.scrollTop ?? 0,
          moved = top - state.lastTop;
        state.lastTop = top;
        if (!state.glide && Math.abs(moved) > 0.5) state.direction = Math.sign(moved);
      },
      schedule = () => {
        track();
        window.clearTimeout(state.settle);
        state.settle = window.setTimeout(glide, SETTLE_MS);
        if (state.frame) return;
        state.frame = requestAnimationFrame(() => ((state.frame = 0), deck && paint(deck)));
      };
    if (!deck) return;
    state.lastTop = deck.scrollTop;
    paint(deck);
    deck.addEventListener("scroll", schedule, { passive: true });
    deck.addEventListener("scrollend", glide);
    READER_INPUT.forEach((type) => deck.addEventListener(type, stopGlide, { passive: true }));
    deck.addEventListener("touchstart", touchDown, { passive: true });
    TOUCH_UP.forEach((type) => deck.addEventListener(type, touchUp, { passive: true }));
    window.addEventListener("resize", schedule);
    return () => {
      deck.removeEventListener("scroll", schedule);
      deck.removeEventListener("scrollend", glide);
      READER_INPUT.forEach((type) => deck.removeEventListener(type, stopGlide));
      deck.removeEventListener("touchstart", touchDown);
      TOUCH_UP.forEach((type) => deck.removeEventListener(type, touchUp));
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(state.frame);
      stopGlide();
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
