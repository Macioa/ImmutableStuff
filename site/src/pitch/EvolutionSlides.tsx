/**
 * TEMPORARY pitch 2 drafts, "Simple start, evolutionary path": six layouts of the same pitch, each
 * with its own parallax (a path that draws as you arrive, a monolith that pops its components
 * off, blocks dropping into place, message streams flowing at three speeds, a dashboard that
 * focuses from blur, a perspective tunnel from client-server to cluster).
 *
 * @module pitch/EvolutionSlides
 * @example
 * ```tsx
 * <Deck><EvolutionSlides /></Deck>
 * ```
 */
import type { CSSProperties } from "react";
import { Slide } from "../deck/Deck";
import { EVOLUTION } from "./content";
import "./evolution_pitch.css";

const { headline, lede, pillars } = EVOLUTION;

const vars = (values: Record<string, number | string>) => values as CSSProperties;

const Tag = ({ children }: { children: string }) => <span className="layout-tag">{children}</span>;

// A: every pillar as a milestone on a path that draws in as the slide arrives
const Path = () => (
  <Slide className="ev-path" label="Evolutionary: path">
    <header>
      <p className="pitch-kicker">The evolutionary path</p>
      <h2 className="pitch-head">{headline}</h2>
    </header>
    <ol className="ev-steps" style={vars({ "--n": pillars.length })}>
      <span className="ev-track" aria-hidden="true" />
      {pillars.map(({ name, line }, i) => (
        <li key={name} style={vars({ "--i": i })}>
          <span className="ev-dot">{i + 1}</span>
          <b>{name}</b>
          <small>{line}</small>
        </li>
      ))}
    </ol>
    <Tag>2A · Path: draws in, milestones rise</Tag>
  </Slide>
);

// B: one simple server whose components pop off to their own nodes as you scroll in
const PopOff = () => {
  const parts = ["Auth", "Payments", "Queue", "Worker", "Mobile API", "Search DB"];
  return (
    <Slide className="ev-pop" label="Evolutionary: pop-off">
      <div className="ev-pop-copy">
        <h2 className="pitch-head hot">{headline}</h2>
        <p className="pitch-lede">
          <b>Pop-off components.</b> {pillars[1].line}. Nothing else changes.
        </p>
      </div>
      <div className="ev-pop-stage" aria-hidden="true">
        <div className="ev-core">
          <span>Client</span>
          <i />
          <span>Server</span>
        </div>
        {parts.map((part, i) => (
          <span key={part} className="ev-part" style={vars({ "--i": i, "--n": parts.length })}>
            {part}
          </span>
        ))}
      </div>
      <Tag>2B · Pop-off: components fly out as you arrive</Tag>
    </Slide>
  );
};

// C: composable code and architecture as blocks that drop in at their own depths
const Blocks = () => {
  const blocks = [
    ["Account", "code"],
    ["Billing", "code"],
    ["Mailer", "code"],
    ["Web app", "arch"],
    ["Main DB", "arch"],
    ["Worker", "arch"],
    ["Events DB", "arch"],
    ["Mobile", "arch"],
  ];
  return (
    <Slide className="ev-blocks" label="Evolutionary: blocks">
      <div className="ev-blocks-copy">
        <p className="pitch-kicker">Composable all the way down</p>
        <h2 className="pitch-head">{headline}</h2>
        <dl>
          {pillars.slice(2, 4).map(({ name, line }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{line}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="ev-wall" aria-hidden="true">
        {blocks.map(([name, kind], i) => (
          <span key={name} className={`ev-block ${kind}`} style={vars({ "--i": i })}>
            {name}
          </span>
        ))}
      </div>
      <Tag>2C · Blocks: drop in at staggered depths</Tag>
    </Slide>
  );
};

// D: queues, pub-subs and log streams as lanes flowing at three speeds behind the headline
const Streams = () => {
  const lanes = [
    ["Queue", "job", 0.4],
    ["Pub-sub", "event", 0.9],
    ["Log stream", "log", 1.5],
  ] as const;
  return (
    <Slide className="ev-streams" label="Evolutionary: streams">
      <div className="ev-lanes" aria-hidden="true">
        {lanes.map(([name, item, speed]) => (
          <div key={name} className="ev-lane" style={vars({ "--s": speed })}>
            <b>{name}</b>
            <span className="ev-flow">
              {Array.from({ length: 14 }, (_, i) => (
                <i key={i}>{item}</i>
              ))}
            </span>
          </div>
        ))}
      </div>
      <div className="ev-streams-copy pitch-glass">
        <h2 className="pitch-head">{headline}</h2>
        <p className="pitch-lede">
          <b>{pillars[4].name}:</b> {pillars[4].line}, from one server to a cluster.
        </p>
      </div>
      <Tag>2D · Streams: three lanes, three speeds</Tag>
    </Slide>
  );
};

// E: monitoring and auto docs as two panels that focus out of blur as the slide centres
const Observe = () => (
  <Slide className="ev-observe" label="Evolutionary: observe">
    <header>
      <h2 className="pitch-head hot">{headline}</h2>
      <p className="pitch-lede">See it as it grows: monitoring and documentation come built in, and extend with you.</p>
    </header>
    <div className="ev-panels">
      <figure className="ev-panel pitch-glass" style={vars({ "--d": -1 })}>
        <figcaption>
          <b>{pillars[5].name}</b> {pillars[5].line}
        </figcaption>
        <svg viewBox="0 0 200 60" className="ev-spark" aria-hidden="true">
          <polyline points="0,48 20,40 40,44 60,30 80,34 100,18 120,26 140,12 160,20 180,8 200,14" />
        </svg>
        <div className="ev-meters" aria-hidden="true">
          <span style={vars({ "--v": 0.62 })}>CPU</span>
          <span style={vars({ "--v": 0.38 })}>Memory</span>
          <span style={vars({ "--v": 0.81 })}>Requests</span>
        </div>
      </figure>
      <figure className="ev-panel pitch-glass" style={vars({ "--d": 1 })}>
        <figcaption>
          <b>{pillars[6].name}</b> {pillars[6].line}
        </figcaption>
        <pre className="ev-doc" aria-hidden="true">
          {`## Payments.checkout/2
Starts a checkout for a plan.

    iex> checkout(account, plan)
    {:ok, %Session{}}`}
        </pre>
      </figure>
    </div>
    <Tag>2E · Observe: blur to focus, panels converge</Tag>
  </Slide>
);

// F: client-server to cluster as words flying out of a perspective tunnel
const Tunnel = () => {
  const stages = ["Client", "Server", "Components", "Cluster"];
  return (
    <Slide className="ev-tunnel" label="Evolutionary: tunnel">
      <div className="ev-tunnel-scene" aria-hidden="true">
        {stages.map((stage, i) => (
          <span key={stage} style={vars({ "--i": i })}>
            {stage}
          </span>
        ))}
      </div>
      <div className="ev-tunnel-copy">
        <h2 className="pitch-head">{headline}</h2>
        <p className="pitch-lede">{lede}</p>
      </div>
      <Tag>2F · Tunnel: perspective zoom through the stages</Tag>
    </Slide>
  );
};

export const EvolutionSlides = () => (
  <>
    <Path />
    <PopOff />
    <Blocks />
    <Streams />
    <Observe />
    <Tunnel />
  </>
);
