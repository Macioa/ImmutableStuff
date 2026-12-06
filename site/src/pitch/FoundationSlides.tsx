/**
 * TEMPORARY pitch 5 drafts, "Strong foundations": six layouts of the same pitch, each with its own
 * parallax (rock strata drifting at four speeds, two circles converging into one, a BEAM cluster
 * at pointer depth, a repo tree that draws in, SOLID columns rising under a roof, declarative
 * and imperative code scrolling past each other).
 *
 * @module pitch/FoundationSlides
 * @example
 * ```tsx
 * <Deck><FoundationSlides /></Deck>
 * ```
 */
import type { CSSProperties } from "react";
import { Slide } from "../deck/Deck";
import { FOUNDATIONS } from "./content";
import "./foundations.css";

const { headline, lede, pillars } = FOUNDATIONS;

const vars = (values: Record<string, number | string>) => values as CSSProperties;

const Tag = ({ children }: { children: string }) => <span className="layout-tag">{children}</span>;

// A: every pillar as a layer of rock, bedrock at the bottom; each layer drifts at its own speed
const Strata = () => {
  const layers = [pillars[3], pillars[2], pillars[0], pillars[1]];
  return (
    <Slide className="fo-strata" label="Foundations: strata">
      <header>
        <h2 className="pitch-head">{headline}</h2>
        <p className="pitch-lede">{lede}</p>
      </header>
      <div className="fo-layers">
        {layers.map(({ name, line }, i) => (
          <div key={name} className="fo-layer" style={vars({ "--i": i, "--s": i % 2 ? -1 : 1 })}>
            <b>{name}</b>
            <span>{line}</span>
          </div>
        ))}
      </div>
      <Tag>5A · Strata: four layers, four speeds</Tag>
    </Slide>
  );
};

// B: convenience and correctness as two circles that slide together as the slide centres
const Venn = () => (
  <Slide className="fo-venn" label="Foundations: convenient and correct">
    <h2 className="pitch-head hot">{headline}</h2>
    <div className="fo-circles" aria-hidden="true">
      <span className="fo-circle left">
        <b>Convenience</b>
        JavaScript, Ruby
      </span>
      <span className="fo-circle right">
        <b>Correctness</b>
        Functional programming
      </span>
      <span className="fo-overlap">Both</span>
    </div>
    <p className="pitch-lede">{pillars[0].line}.</p>
    <Tag>5B · Venn: circles converge as you arrive</Tag>
  </Slide>
);

// C: Erlang and Phoenix as a cluster of nodes floating at different depths behind the pointer
const Cluster = () => {
  const nodes = [
    [18, 22, 1.4],
    [52, 12, 0.6],
    [82, 28, 1.1],
    [30, 58, 0.9],
    [68, 62, 1.6],
    [12, 82, 0.5],
    [48, 88, 1.2],
    [88, 82, 0.8],
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 4],
    [3, 4],
    [3, 5],
    [3, 6],
    [4, 6],
    [4, 7],
    [6, 7],
  ];
  return (
    <Slide className="fo-cluster" label="Foundations: Erlang and Phoenix">
      <div className="fo-cluster-copy">
        <p className="pitch-kicker">{pillars[1].name}</p>
        <h2 className="pitch-head">{headline}</h2>
        <p className="pitch-lede">{pillars[1].line}: the runtime behind decades of always-on systems.</p>
      </div>
      <div className="fo-graph" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {edges.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
          ))}
        </svg>
        {nodes.map(([x, y, d], i) => (
          <span key={i} className="fo-node" style={vars({ "--x": `${x}%`, "--y": `${y}%`, "--d": d })}>
            {i === 1 ? "phoenix" : `node${i}`}
          </span>
        ))}
      </div>
      <Tag>5C · Cluster: pointer depth + scroll rise</Tag>
    </Slide>
  );
};

// D: hybrid repos as a tree that draws in: one trunk, some branches in, some branched out
const Repos = () => (
  <Slide className="fo-repos" label="Foundations: hybrid repos">
    <div className="fo-tree" aria-hidden="true">
      <svg viewBox="0 0 400 300">
        <path className="trunk" d="M200 300 V150" />
        <path d="M200 200 C200 170 120 170 110 130" />
        <path d="M200 180 C200 150 290 160 300 120" />
        <path d="M200 150 C200 110 200 90 200 70" />
        <path className="out" d="M110 130 C90 90 60 80 40 50" />
        <path className="out" d="M300 120 C320 90 350 70 370 40" />
      </svg>
      <span style={vars({ "--x": "50%", "--y": "18%" })}>monorepo</span>
      <span style={vars({ "--x": "27%", "--y": "42%" })}>apps/web</span>
      <span style={vars({ "--x": "75%", "--y": "38%" })}>apps/api</span>
      <span className="out" style={vars({ "--x": "10%", "--y": "12%" })}>
        shared lib repo
      </span>
      <span className="out" style={vars({ "--x": "92%", "--y": "9%" })}>
        mobile repo
      </span>
    </div>
    <div className="fo-repos-copy">
      <h2 className="pitch-head hot">{headline}</h2>
      <p className="pitch-lede">
        <b>{pillars[2].name}.</b> {pillars[2].line}.
      </p>
    </div>
    <Tag>5D · Repos: the tree draws in</Tag>
  </Slide>
);

// E: SOLID as five columns that rise to hold up a roof of shared libraries
const Temple = () => (
  <Slide className="fo-temple" label="Foundations: SOLID">
    <h2 className="pitch-head">{headline}</h2>
    <div className="fo-building" aria-hidden="true">
      <span className="fo-roof">Shared libraries between apps</span>
      <div className="fo-columns">
        {["S", "O", "L", "I", "D"].map((l, i) => (
          <span key={l} style={vars({ "--i": i })}>
            {l}
          </span>
        ))}
      </div>
      <span className="fo-base" />
    </div>
    <p className="pitch-lede">{pillars[3].line}.</p>
    <Tag>5E · Temple: columns rise, roof lands</Tag>
  </Slide>
);

// F: declarative tooling drives imperative state: the spec and the generated code scroll past
const Declare = () => (
  <Slide className="fo-declare" label="Foundations: declarative to imperative">
    <h2 className="pitch-head">{headline}</h2>
    <div className="fo-code">
      <figure className="pitch-glass" style={vars({ "--dir": 1 })}>
        <figcaption>You declare</figcaption>
        <pre>{`entity: Invoice
fields:
  amount: integer
  status: string
  account: belongs_to`}</pre>
      </figure>
      <span className="fo-arrow" aria-hidden="true">
        →
      </span>
      <figure className="pitch-glass" style={vars({ "--dir": -1 })}>
        <figcaption>You get</figcaption>
        <pre>{`export const invoiceSlice = createSlice({
  name: "invoice",
  initialState,
  reducers: { setInvoices, addInvoice },
});
def create_invoice(attrs), do: ...`}</pre>
      </figure>
    </div>
    <p className="pitch-lede">Reusable imperative state patterns, driven by declarative tooling.</p>
    <Tag>5F · Declare: spec and code pass each other</Tag>
  </Slide>
);

export const FoundationSlides = () => (
  <>
    <Strata />
    <Venn />
    <Cluster />
    <Repos />
    <Temple />
    <Declare />
  </>
);
