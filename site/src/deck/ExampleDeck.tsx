/**
 * Six example slides for trying the deck utility: each pairs a responsive layout with its own
 * parallax mix (zoom, opposing drift, staggered rise, spin + tilt, blur + zoom, fade + drift).
 * They follow the home page's start slide.
 *
 * @module deck/ExampleDeck
 * @example
 * ```tsx
 * <Deck>
 *   <Slide className="deck-start">...</Slide>
 *   <ExampleSlides />
 * </Deck>
 * ```
 */
import { Layer, Slide } from "./Deck";
import "./example_deck.css";

export const ExampleSlides = () => (
  <>
    {/* 1. Start: title zooms in as it centres, orbs rise at three depths */}
    <Slide label="Title">
      <Layer effect="rise" depth={1.2} className="deck-bg">
        <span className="orb orb-cyan" />
      </Layer>
      <Layer effect="rise" depth={-0.8} className="deck-bg">
        <span className="orb orb-orange" />
      </Layer>
      <Layer effect="rise" depth={0.4} className="deck-bg">
        <span className="orb orb-purple" />
      </Layer>
      <Layer effect="zoom" depth={0.6}>
        <p className="kicker">Pitch deck example</p>
        <h1 className="deck-title">Immutable Stack</h1>
        <p className="lede">Generated full-stack apps you can trust to regenerate.</p>
      </Layer>
    </Slide>

    {/* 2. Problem: copy and visual drift in from opposite sides */}
    <Slide layout="split" label="Problem">
      <Layer effect="drift" depth={0.7}>
        <p className="kicker">The problem</p>
        <h2>Scaffolds rot the moment you edit them</h2>
        <p>Generators write code once. After the first change, nothing can safely regenerate it.</p>
      </Layer>
      <Layer effect="drift" depth={-0.7}>
        <div className="mock-card rot">
          <span />
          <span />
          <span className="bad" />
          <span />
        </div>
      </Layer>
    </Slide>

    {/* 3. Solution: three cards rise at staggered depths */}
    <Slide layout="grid" label="Solution">
      {[
        ["Deterministic", "Same input, same output, every time.", 0.2],
        ["Composable", "Add auth, payments, workers, mobile: each a command.", 0.5],
        ["Regenerable", "Edits live beside generated code, never inside it.", 0.8],
      ].map(([title, text, depth]) => (
        <Layer key={title as string} effect="rise" depth={depth as number}>
          <div className="mock-card feature">
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </Layer>
      ))}
    </Slide>

    {/* 4. How it works: rings spin behind a headline that tilts upright */}
    <Slide label="How it works">
      <Layer effect="spin" depth={1} className="deck-bg">
        <span className="ring ring-lg" />
      </Layer>
      <Layer effect="spin" depth={-1.4} className="deck-bg">
        <span className="ring ring-sm" />
      </Layer>
      <Layer effect="tilt" depth={1}>
        <p className="kicker">How it works</p>
        <h2>Genfile → generators → Elixir + React</h2>
        <p className="lede">One description drives the schema, API, state and UI.</p>
      </Layer>
    </Slide>

    {/* 5. Traction: stats sharpen out of a blur, the headline number zooms */}
    <Slide layout="split" label="Traction">
      <Layer effect="zoom" depth={0.9}>
        <p className="big-number">13</p>
        <p className="kicker">commands, one stack</p>
      </Layer>
      <Layer effect="blur" depth={1}>
        <ul className="stats">
          <li><strong>0</strong> hand-edited generated files</li>
          <li><strong>1</strong> dependency cache for every project</li>
          <li><strong>3</strong> clouds from one release command</li>
        </ul>
      </Layer>
    </Slide>

    {/* 6. Ask: text fades up while stripes slide in opposite directions */}
    <Slide label="The ask">
      <Layer effect="drift" depth={0.9} className="deck-bg">
        <span className="stripe stripe-a" />
      </Layer>
      <Layer effect="drift" depth={-0.9} className="deck-bg">
        <span className="stripe stripe-b" />
      </Layer>
      <Layer effect="fade" depth={0.8}>
        <p className="kicker">The ask</p>
        <h2>Join the beta</h2>
        <p className="lede">Coming soon. Scroll back up to start again.</p>
      </Layer>
    </Slide>
  </>
);
