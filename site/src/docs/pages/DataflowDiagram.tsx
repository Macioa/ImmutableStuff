/**
 * The Immutable Stack state flow diagram, redrawn from dataflow.drawio in the site theme: the same
 * boxes nested the same way, the same links, with icons beside the labels.
 *
 * @module docs/pages/DataflowDiagram
 * @example
 * ```tsx
 * <DataflowDiagram />
 * ```
 */
import { Icons, Markers } from "./diagram_icons";

type Row = { label: string; y: number };

// A titled card with one row per member, e.g. Controller with show / update / delete
const Card = ({ x, y, w, h, title, rows, tone, icon }: {
  x: number; y: number; w: number; h: number; title: string; rows: Row[]; tone: "orange" | "cyan"; icon?: string;
}) => (
  <g className={`df-card df-${tone}`}>
    <rect x={x} y={y} width={w} height={h} rx={8} />
    <path d={`M${x} ${y + 30} H${x + w}`} className="df-card-rule" />
    {icon && <use href={`#${icon}`} x={x + 8} y={y + 7} width={16} height={16} />}
    <text x={icon ? x + 30 : x + w / 2} y={y + 20} className="df-card-title" textAnchor={icon ? "start" : "middle"}>
      {title}
    </text>
    {rows.map(({ label, y: ry }) => (
      <text key={label} x={x + 12} y={ry + 4} className="df-row">
        {label}
      </text>
    ))}
  </g>
);

// A small rounded label with an icon: reducers, selectors, dispatch, Global Store
const Pill = ({ x, y, w, label, icon, tone }: { x: number; y: number; w: number; label: string; icon: string; tone: "orange" | "cyan" }) => (
  <g className={`df-pill df-${tone}`}>
    <rect x={x} y={y} width={w} height={32} rx={16} />
    <use href={`#${icon}`} x={x + 10} y={y + 8} width={16} height={16} />
    <text x={x + 32} y={y + 21}>{label}</text>
  </g>
);

// A browser-style frame: MY APP, App Parent Component, App Child Component
const Frame = ({ x, y, w, h, title, depth }: { x: number; y: number; w: number; h: number; title: string; depth: number }) => (
  <g className={`df-frame df-frame-${depth}`}>
    <rect x={x} y={y} width={w} height={h} rx={8} />
    <path d={`M${x} ${y + 22} H${x + w}`} className="df-card-rule" />
    {[0, 1, 2].map((i) => <circle key={i} cx={x + 10 + i * 9} cy={y + 11} r={2.6} />)}
    <text x={x + 40} y={y + 15}>{title}</text>
  </g>
);

const Arrow = ({ d, dashed }: { d: string; dashed?: boolean }) => (
  <path d={d} className={dashed ? "df-edge df-edge-dashed" : "df-edge"} markerEnd={dashed ? "url(#df-head-dashed)" : "url(#df-head)"} />
);

const CTRL = [{ label: "show", y: 247 }, { label: "update", y: 287 }, { label: "delete", y: 327 }];
const CTX = [{ label: "get", y: 247 }, { label: "update", y: 287 }, { label: "delete", y: 327 }];
const SCHEMA = [{ label: "Users", y: 247 }, { label: "Posts", y: 287 }];
const REQ =[{ label: "fetchUser", y: 270 }, { label: "fetchUsers", y: 296 }, { label: "deletePost", y: 322 }];

export const DataflowDiagram = () => (
  <svg className="df-svg" viewBox="0 0 1000 650" role="img" aria-label="Immutable State Flow">
    <defs>
      <Icons />
      <Markers />
    </defs>

    {/* Immutable Stack State Flow: the whole frame */}
    <rect x={2} y={2} width={996} height={646} rx={14} className="df-outer" />
    <text x={500} y={30} textAnchor="middle" className="df-outer-title">Immutable Stack State Flow</text>

    {/* Database, outside Phoenix */}
    <g className="df-db">
      <use href="#i-db" x={30} y={238} width={64} height={78} />
      <text x={62} y={228} textAnchor="middle">Database</text>
    </g>

    {/* Phoenix */}
    <g className="df-lane df-orange">
      <rect x={130} y={55} width={380} height={440} rx={12} />
      <text x={320} y={80} textAnchor="middle">Phoenix</text>
    </g>
    <Card x={390} y={110} w={110} h={46} title="Worker" rows={[]} tone="orange" icon="i-gear" />
    <Card x={146} y={200} w={92} h={110} title="Schema Layer" rows={SCHEMA} tone="orange" />
    <Card x={266} y={200} w={96} h={150} title="Context API" rows={CTX} tone="orange" />
    <Card x={390} y={200} w={110} h={150} title="Controller" rows={CTRL} tone="orange" />
    <Card x={390} y={390} w={110} h={66} title="Channel" rows={[{ label: "api", y: 442 }]} tone="orange" icon="i-duplex" />

    {/* router, between Phoenix and React / Redux */}
    <g className="df-router">
      <circle cx={548} cy={287} r={7} />
      <use href="#i-fork" x={536} y={244} width={24} height={24} />
      <text x={548} y={236} textAnchor="middle">router</text>
    </g>

    {/* REDUX / REACT labels with their divider */}
    <text className="df-side" transform="translate(590 325) rotate(-90)" textAnchor="middle">REDUX</text>
    <path d="M575 420 H595" className="df-divider" />
    <text className="df-side" transform="translate(585 525) rotate(-90)" textAnchor="middle">REACT</text>

    {/* React / Redux */}
    <g className="df-lane df-cyan">
      <rect x={605} y={55} width={380} height={580} rx={12} />
      <text x={795} y={80} textAnchor="middle">React / Redux</text>
    </g>
    <Pill x={730} y={100} w={130} label="Global Store" icon="i-layers" tone="cyan" />
    <Pill x={622} y={170} w={104} label="reducers" icon="i-merge" tone="cyan" />
    <Pill x={862} y={170} w={108} label="selectors" icon="i-filter" tone="cyan" />
    <Card x={622} y={225} w={130} h={115} title="Request API" rows={REQ} tone="cyan" icon="i-oneway" />
    <Pill x={622} y={370} w={104} label="dispatch" icon="i-send" tone="cyan" />

    <Frame x={618} y={420} w={356} h={204} title="MY APP" depth={0} />
    <Frame x={632} y={452} w={328} h={162} title="App Parent Component" depth={1} />
    <Frame x={706} y={484} w={244} h={122} title="App Child Component" depth={2} />
    <g className="df-page">
      <rect x={812} y={518} width={128} height={80} rx={6} />
      <use href="#i-component" x={820} y={524} width={14} height={14} />
      <text x={840} y={535}>Stateful Widget</text>
      {[548, 558, 568].map((y, i) => <rect key={y} x={822} y={y} width={i === 2 ? 60 : 100} height={4} rx={2} className="df-skeleton" />)}
      <rect x={880} y={574} width={50} height={18} rx={9} className="df-button" />
      <text x={905} y={587} textAnchor="middle" className="df-button-text">Button</text>
    </g>

    {/* Phoenix links */}
    <Arrow d="M390 247 H364" />
    <Arrow d="M390 287 H364" />
    <Arrow d="M390 327 H364" />
    <Arrow d="M266 247 H240" />
    <Arrow d="M266 287 H240" />
    <Arrow d="M146 247 L98 268" />
    <Arrow d="M390 133 H314 V198" />
    <Arrow d="M390 423 H314 V352" />

    {/* Request API → router → Controller */}
    <Arrow d="M622 260 L557 284" />
    <Arrow d="M502 249 L541 283" dashed />
    {/* router ⇢ reducers */}
    <Arrow d="M553 280 C568 240 585 178 619 178" dashed />
    <Arrow d="M541 287 H502" />
    <Arrow d="M541 291 L502 325" />

    {/* deletePost → Channel; Channel ⇢ reducers */}
    <Arrow d="M622 322 C570 322 560 415 502 415" />
    <Arrow d="M500 398 C550 398 578 300 590 245 C597 214 604 196 619 196" dashed />

    {/* Store, selectors, components */}
    <Arrow d="M674 170 L732 132" />
    <Arrow d="M860 120 L912 168" />
    <Arrow d="M930 202 V482" />
    <Arrow d="M674 420 V404" />
    {/* dispatch → Request API → reducers */}
    <Arrow d="M674 370 V343" />
    <Arrow d="M674 225 V205" />
    {/* Button ⇢ dispatch */}
    <Arrow d="M878 583 C820 560 720 520 700 404" dashed />
    <Arrow d="M780 506 L812 528" />
    <Arrow d="M780 506 L830 516" />
  </svg>
);
