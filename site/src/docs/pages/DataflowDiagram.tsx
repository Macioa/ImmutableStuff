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

const WIKI = (page: string) => `https://en.wikipedia.org/wiki/${page}`;

// Header links: Phoenix pages for Context API and Channel, LiveView streams for LiveData,
// React / Redux pages for the front-end state pieces, Wikipedia for the general ideas.
const HREF = {
  phoenix: WIKI("Phoenix_(web_framework)"),
  react: WIKI("React_(software)"),
  redux: WIKI("Redux_(JavaScript_library)"),
  database: WIKI("Database"),
  worker: WIKI("Job_queue"),
  pubsub: WIKI("Publish%E2%80%93subscribe_pattern"),
  live: "https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html#stream/4",
  schema: WIKI("Database_schema"),
  context: "https://hexdocs.pm/phoenix/contexts.html",
  controller: WIKI("Model%E2%80%93view%E2%80%93controller"),
  channel: "https://hexdocs.pm/phoenix/channels.html",
  router: WIKI("Routing"),
  hooks: "https://react.dev/reference/react/hooks",
  store: "https://redux.js.org/api/store",
  reducers: "https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers",
  selectors: "https://redux.js.org/usage/deriving-data-selectors",
  request: WIKI("REST"),
  dispatch: "https://redux.js.org/api/store#dispatchaction",
};

// A header that opens its link in a new tab
const Linked = ({ href, children }: { href?: string; children: React.ReactNode }) =>
  href ? <a href={href} target="_blank" rel="noreferrer" className="df-link">{children}</a> : <>{children}</>;

// A titled card with one row per member, e.g. Controller with show / update / delete
const Card = ({ x, y, w, h, title, rows, tone, icon, href }: {
  x: number; y: number; w: number; h: number; title: string; rows: Row[]; tone: "orange" | "cyan"; icon?: string; href?: string;
}) => (
  <g className={`df-card df-${tone}`}>
    <rect x={x} y={y} width={w} height={h} rx={8} />
    <path d={`M${x} ${y + 30} H${x + w}`} className="df-card-rule" />
    {icon && <use href={`#${icon}`} x={x + 8} y={y + 7} width={16} height={16} />}
    <Linked href={href}>
      <text x={icon ? x + 30 : x + w / 2} y={y + 20} className="df-card-title" textAnchor={icon ? "start" : "middle"}>
        {title}
      </text>
    </Linked>
    {rows.map(({ label, y: ry }) => (
      <text key={label} x={x + 12} y={ry + 4} className="df-row">
        {label}
      </text>
    ))}
  </g>
);

// A small rounded label with an icon: reducers, selectors, dispatch, Global Store
const Pill = ({ x, y, w, label, icon, tone, href }: {
  x: number; y: number; w: number; label: string; icon: string; tone: "orange" | "cyan"; href?: string;
}) => (
  <g className={`df-pill df-${tone}`}>
    <rect x={x} y={y} width={w} height={32} rx={16} />
    <use href={`#${icon}`} x={x + 10} y={y + 8} width={16} height={16} />
    <Linked href={href}><text x={x + 32} y={y + 21}>{label}</text></Linked>
  </g>
);

// A browser-style frame: MY APP, App Parent Component, Stateful Component
const Frame = ({ x, y, w, h, title, depth }: { x: number; y: number; w: number; h: number; title: string; depth: number }) => (
  <g className={`df-frame df-frame-${depth}`}>
    <rect x={x} y={y} width={w} height={h} rx={8} />
    <path d={`M${x} ${y + 22} H${x + w}`} className="df-card-rule" />
    {[0, 1, 2].map((i) => <circle key={i} cx={x + 10 + i * 9} cy={y + 11} r={2.6} />)}
    <text x={x + 40} y={y + 15}>{title}</text>
  </g>
);

// solid: request; dashed: response; live: live data (SSE), server to client
const Arrow = ({ d, dashed, live }: { d: string; dashed?: boolean; live?: boolean }) => (
  <path
    d={d}
    className={live ? "df-edge df-edge-live" : dashed ? "df-edge df-edge-dashed" : "df-edge"}
    markerEnd={live ? "url(#df-head-live)" : dashed ? "url(#df-head-dashed)" : "url(#df-head)"}
  />
);

const ROWS = [247, 272, 297, 322];
const CTRL = ["show", "create", "update", "delete"].map((label, i) => ({ label, y: ROWS[i] }));
const CTX = ["get", "create", "update", "delete"].map((label, i) => ({ label, y: ROWS[i] }));
const SCHEMA = [{ label: "schema", y: 247 }, { label: "changeset", y: 272 }];
const REQ = [{ label: "fetch", y: 272 }, { label: "update", y: 298 }];
// Channel Feed lines: [y, avatar colour, line width, own line on the right]
const FEED: [number, string, number, boolean][] = [
  [534, "#ff7a3d", 70, false],
  [543, "#d27bff", 46, false],
  [552, "#61dafb", 58, true],
  [561, "#7bd88f", 84, false],
  [570, "#ffd166", 38, false],
];
// <Entity>Live.Stream (mount / handle_info) and <Entity>Live.SSE, the plug the router's /sse/<entity> runs
const LIVE = [{ label: "Stream", y: 145 }, { label: "SSE", y: 168 }];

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
      <Linked href={HREF.database}><text x={62} y={228} textAnchor="middle">Database</text></Linked>
    </g>

    {/* Phoenix */}
    <g className="df-lane df-orange">
      <rect x={130} y={55} width={380} height={440} rx={12} />
      <Linked href={HREF.phoenix}><text x={320} y={80} textAnchor="middle">Phoenix</text></Linked>
    </g>
    <Card x={146} y={95} w={110} h={40} title="Worker" href={HREF.worker} rows={[]} tone="orange" icon="i-gear" />
    <Pill x={300} y={145} w={86} label="PubSub" href={HREF.pubsub} icon="i-send" tone="orange" />
    <Card x={400} y={95} w={100} h={86} title="LiveData" href={HREF.live} rows={LIVE} tone="orange" icon="i-oneway" />
    <Card x={146} y={200} w={92} h={110} title="Schema Layer" href={HREF.schema} rows={SCHEMA} tone="orange" />
    <Card x={266} y={200} w={96} h={150} title="Context API" href={HREF.context} rows={CTX} tone="orange" />
    <Card x={390} y={200} w={110} h={150} title="Controller" href={HREF.controller} rows={CTRL} tone="orange" />
    <Card x={390} y={390} w={110} h={66} title="Channel" href={HREF.channel} rows={[{ label: "api", y: 442 }]} tone="orange" icon="i-duplex" />

    {/* router, between Phoenix and React / Redux */}
    <g className="df-router">
      <circle cx={548} cy={287} r={7} />
      <use href="#i-fork" x={536} y={244} width={24} height={24} />
      <Linked href={HREF.router}><text x={548} y={236} textAnchor="middle">router</text></Linked>
    </g>

    {/* REDUX / REACT labels with their divider */}
    <text className="df-side" transform="translate(590 325) rotate(-90)" textAnchor="middle">REDUX</text>
    <path d="M575 420 H595" className="df-divider" />
    <text className="df-side" transform="translate(585 525) rotate(-90)" textAnchor="middle">REACT</text>

    {/* React / Redux */}
    <g className="df-lane df-cyan">
      <rect x={605} y={55} width={380} height={580} rx={12} />
      <text x={795} y={80} textAnchor="middle">
        <Linked href={HREF.react}><tspan>React</tspan></Linked> / <Linked href={HREF.redux}><tspan>Redux</tspan></Linked>
      </text>
    </g>
    <Pill x={730} y={100} w={130} label="Global Store" href={HREF.store} icon="i-layers" tone="cyan" />
    <Card x={614} y={98} w={96} h={54} title="Hooks" href={HREF.hooks} rows={[{ label: "useLive", y: 142 }]} tone="cyan" icon="i-component" />
    <Pill x={622} y={170} w={104} label="reducers" href={HREF.reducers} icon="i-merge" tone="cyan" />
    <Pill x={862} y={170} w={108} label="selectors" href={HREF.selectors} icon="i-filter" tone="cyan" />
    <Card x={622} y={225} w={130} h={90} title="Request API" href={HREF.request} rows={REQ} tone="cyan" icon="i-oneway" />
    <Pill x={622} y={370} w={104} label="dispatch" href={HREF.dispatch} icon="i-send" tone="cyan" />

    <Frame x={618} y={420} w={356} h={204} title="MY APP" depth={0} />
    <Frame x={632} y={452} w={328} h={162} title="App Parent Component" depth={1} />
    <Frame x={640} y={476} w={312} h={132} title="Stateful Component" depth={2} />
    {/* Channel Feed: many people posting in a running feed */}
    <g className="df-page">
      <rect x={650} y={506} width={140} height={94} rx={6} />
      <use href="#i-duplex" x={658} y={512} width={14} height={14} />
      <text x={678} y={523}>Channel Feed</text>
      <circle cx={782} cy={518} r={2.5} fill="#7bd88f" />
      {FEED.map(([y, color, w, mine]) => (
        <g key={y}>
          <circle cx={mine ? 778 : 662} cy={y + 2} r={4} fill={color} />
          <rect x={mine ? 770 - w : 670} y={y} width={w} height={4} rx={2} className="df-skeleton" />
        </g>
      ))}
      <rect x={658} y={586} width={124} height={8} rx={4} className="df-skeleton" />
    </g>
    <g className="df-page">
      <rect x={802} y={506} width={140} height={94} rx={6} />
      <use href="#i-component" x={810} y={512} width={14} height={14} />
      <text x={830} y={523}>Widget</text>
      {[538, 548, 558].map((y, i) => <rect key={y} x={812} y={y} width={i === 2 ? 66 : 112} height={4} rx={2} className="df-skeleton" />)}
      <rect x={882} y={574} width={50} height={18} rx={9} className="df-button" />
      <text x={907} y={587} textAnchor="middle" className="df-button-text">Button</text>
    </g>

    {/* Phoenix links */}
    {ROWS.map((y) => <Arrow key={y} d={`M390 ${y} H364`} />)}
    <Arrow d="M266 247 H240" />
    <Arrow d="M266 272 H240" />
    <Arrow d="M146 247 L98 268" />
    {/* Worker writes through Context API */}
    <Arrow d="M256 115 H286 V198" />
    <Arrow d="M390 423 H314 V352" />

    {/* Live data: create / update / delete publish (Broadcast.records) → PubSub → LiveData Stream → SSE */}
    <Arrow d="M320 200 V180" live />
    <Arrow d="M386 156 L398 148" live />
    <Arrow d="M488 148 V160" live />
    {/* LiveData Stream mounts with every record from Context API */}
    <Arrow d="M402 176 L358 198" />
    {/* GET /sse/<entity>: router → LiveData SSE; event stream ⇢ router ⇢ useLive → reducers */}
    <Arrow d="M543 280 L503 178" />
    <Arrow d="M502 166 C535 172 552 230 552 277" live />
    <Arrow d="M546 279 C548 200 580 128 611 128" live />
    <Arrow d="M662 152 V167" live />

    {/* Request API → router → Controller */}
    <Arrow d="M622 260 L557 284" />
    <Arrow d="M502 249 L541 283" dashed />
    {/* router ⇢ reducers */}
    <Arrow d="M553 280 C568 240 585 178 619 178" dashed />
    <Arrow d="M541 287 H502" />
    <Arrow d="M541 291 L502 325" />

    {/* Channel Feed → Channel; Channel ⇢ reducers */}
    <Arrow d="M650 530 C592 500 560 430 502 430" />
    <Arrow d="M500 398 C550 398 578 300 590 245 C597 214 604 196 619 196" dashed />

    {/* Store, selectors, components */}
    <Arrow d="M700 170 L740 134" />
    <Arrow d="M860 120 L912 168" />
    <Arrow d="M930 202 V474" />
    <Arrow d="M674 420 V404" />
    {/* dispatch → Request API → reducers */}
    <Arrow d="M674 370 V318" />
    {/* Request API → reducers */}
    <Arrow d="M674 225 V205" />
    {/* Button ⇢ dispatch */}
    <Arrow d="M890 572 C870 540 760 470 700 404" dashed />
    <Arrow d="M720 492 V504" />
    <Arrow d="M872 492 V504" />

    {/* Legend */}
    <g className="df-legend">
      <path d="M146 540 H176" className="df-edge" markerEnd="url(#df-head)" /><text x={184} y={544}>request</text>
      <path d="M146 566 H176" className="df-edge df-edge-dashed" markerEnd="url(#df-head-dashed)" /><text x={184} y={570}>response</text>
      <path d="M146 592 H176" className="df-edge df-edge-live" markerEnd="url(#df-head-live)" /><text x={184} y={596}>live data (SSE, server to client)</text>
    </g>
  </svg>
);
