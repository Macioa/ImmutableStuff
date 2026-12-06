/**
 * Pitch deck utility. <Deck> is a full-window scroller whose <Slide>s each fill the browser; when
 * scrolling settles, the slide nearest the centre eases into place. Each slide carries --p (-1 above centre ... 0 centred ...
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
// rarely triggers it. Instead, once scrolling settles, centre the nearest slide.
const SETTLE_MS = 140;

const snapNearest = (deck: HTMLElement) => {
  const viewport = deck.clientHeight,
    slides = [...deck.querySelectorAll<HTMLElement>(".deck-slide")],
    nearest = slides.reduce<HTMLElement | undefined>(
      (best, slide) =>
        !best || Math.abs(progress(slide, viewport)) < Math.abs(progress(best, viewport)) ? slide : best,
      undefined,
    ),
    offset = nearest && nearest.getBoundingClientRect().top + nearest.offsetHeight / 2 - viewport / 2;
  if (offset && Math.abs(offset) > 2) deck.scrollBy({ top: offset, behavior: "smooth" });
};

export const Deck = ({ children, label = "Pitch deck" }: { children: ReactNode; label?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  // One rAF-throttled scroll and resize listener paints every slide's position
  useEffect(() => {
    const deck = ref.current,
      state = { frame: 0, settle: 0 },
      schedule = () => {
        window.clearTimeout(state.settle);
        state.settle = window.setTimeout(() => deck && snapNearest(deck), SETTLE_MS);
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
