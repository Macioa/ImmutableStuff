/**
 * The State flow docs page: the text of dataflow.md, with its diagrams and examples redrawn in the
 * site theme, and a live data (SSE) section ahead of Channels.
 *
 * @module docs/pages/Dataflow
 * @example
 * ```tsx
 * <Dataflow />
 * ```
 */
import type { ComponentType, ReactNode } from "react";
import {
  ApartmentOutlined,
  ApiOutlined,
  DatabaseOutlined,
  DesktopOutlined,
  FilterOutlined,
  FunctionOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { DataflowDiagram } from "./DataflowDiagram";
import { HigherOrderDiagram } from "./HigherOrderDiagram";
import { ChannelsDiagram } from "./ChannelsDiagram";
import { SseDiagram } from "./SseDiagram";
import "./dataflow.css";

type Link = [string, string];

const WIKI = (page: string) => `https://en.wikipedia.org/wiki/${page}`;

const L = {
  rest: WIKI("REST"),
  socket: WIKI("Network_socket"),
  pubsub: WIKI("Publish%E2%80%93subscribe_pattern"),
  html: WIKI("HTML"),
  channels: "https://hexdocs.pm/phoenix/channels.html",
  liveView: "https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html",
  sse: WIKI("Server-sent_events"),
  http: WIKI("HTTP"),
  hoc: "https://en.wikipedia.org/wiki/Higher-order_function",
  store: "https://redux.js.org/api/store",
  redux: "https://redux.js.org/",
  react: "https://react.dev/",
  stack: "https://github.com/macioa/immutablestack",
  elixir: "https://elixir-lang.org/",
  phoenix: "https://www.phoenixframework.org/",
  render: "https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0",
  topic: "https://hexdocs.pm/phoenix/channels.html#topics",
};

const TCP: Link = ["TCP", WIKI("Transmission_Control_Protocol")];

const HTTP: Link = ["HTTP", WIKI("HTTP")];

/** Method, its type as a link, its protocol as linked layers (outer first, the last in parentheses), its definition. */
const METHODS: [string, Link, Link[], string][] = [
  ["Request", ["Half-Duplex", WIKI("Duplex_(telecommunications)#Half_duplex")], [HTTP, TCP], "Router / Controller"],
  ["Live data", ["Simplex (server to client)", WIKI("Simplex_communication")], [["SSE", WIKI("Server-sent_events")], HTTP, TCP], "Live stream"],
  ["Channel", ["Full-Duplex", WIKI("Duplex_(telecommunications)#Full_duplex")], [["WEBSOCKET", WIKI("WebSocket")], TCP], "Channel Handler"],
];

/** Table cells that name a RESTful request or a channel. */
const METHOD_LINKS: Record<string, string> = {
  Request: WIKI("REST"),
  Channel: "https://hexdocs.pm/phoenix/channels.html",
  "Channel Handler": "https://hexdocs.pm/phoenix/channels.html",
};

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);

/** Protocol layers as links: "SSE over HTTP (TCP)". */
const Protocol = ({ layers }: { layers: Link[] }) => {
  const outer = layers.slice(0, -1),
    last = layers[layers.length - 1];
  return (
    <>
      {outer.map(([text, href], i) => (
        <span key={text}>{i > 0 && " over "}<Ext href={href}>{text}</Ext></span>
      ))}
      {" ("}<Ext href={last[1]}>{last[0]}</Ext>{")"}
    </>
  );
};

/** " (Request API)" with its last word linked. */
const LastWordLink = ({ text, href }: { text: string; href: string }) => {
  const inner = text.slice(0, -1),
    cut = inner.lastIndexOf(" ") + 1;
  return <>{inner.slice(0, cut)}<Ext href={href}>{inner.slice(cut)}</Ext>)</>;
};

const MVCC: [string, string, string][] = [
  ["Model", "https://hexdocs.pm/ecto/Ecto.Schema.html", "Ecto Schema for data definitions, life cycles, and validations"],
  ["View", "https://hexdocs.pm/phoenix/json_and_apis.html", "JSON Handler for standardized responses"],
  ["Context", "https://hexdocs.pm/phoenix/contexts.html", "internal "],
  ["Controller", "https://hexdocs.pm/phoenix/controllers.html", "Controller or "],
];

const ORANGE_STEPS = ["Request", "Store"];

/** Icon, the lead words, their link (if any), the rest of the step, and a link for its last word in parentheses. */
const CHAIN: [ComponentType, string, string | null, string, string?][] = [
  [ApartmentOutlined, "Higher Order", "https://en.wikipedia.org/wiki/Higher-order_function", " Component"],
  [SendOutlined, "Dispatch", "https://redux.js.org/api/store#dispatchaction", " (send the action)"],
  [ApiOutlined, "Request", WIKI("REST"), " (Request API)", WIKI("REST")],
  [FunctionOutlined, "Reducer", "https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers", " (set state)"],
  [DatabaseOutlined, "Store", "https://redux.js.org/api/store", " (global app store)", "https://redux.js.org/api/store"],
  [FilterOutlined, "Selector", "https://redux.js.org/usage/deriving-data-selectors", " (select data from global state)"],
  [DesktopOutlined, "Render", L.render, " Component"],
];

export const Dataflow = () => (
  <div className="df-doc">
    <h2 className="df-subtitle">(in <Ext href={L.stack}>Immutable Stack</Ext>)</h2>
    <p>
      State flow in the <Ext href={L.stack}>ImmutableStack</Ext> centers around principles of{" "}
      <a href="../determinism/">determinism</a> and{" "}
      <a href="../composability/">composability</a>.
    </p>
    <p>The two primary mechanisms for data transfer in a basic Immutable application are:</p>
    <table className="df-table">
      <thead>
        <tr>
          {["METHOD", "TYPE", "PROTOCOL", "DEFINITION"].map((h) => <th key={h}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {METHODS.map(([method, type, layers, definition]) => (
          <tr key={method}>
            <td>{METHOD_LINKS[method] ? <Ext href={METHOD_LINKS[method]}>{method}</Ext> : method}</td>
            <td><Ext href={type[1]}>{type[0]}</Ext></td>
            <td><Protocol layers={layers} /></td>
            <td>{METHOD_LINKS[definition] ? <Ext href={METHOD_LINKS[definition]}>{definition}</Ext> : definition}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <figure className="df-figure">
      <DataflowDiagram />
    </figure>

    <h2>Back End (<Ext href={L.elixir}>Elixir</Ext> / <Ext href={L.phoenix}>Phoenix</Ext>)</h2>
    <p>State flow in <Ext href={L.phoenix}>Phoenix</Ext> follows a standard MVCC pattern:</p>
    <ul>
      {MVCC.map(([word, href, rest]) => (
        <li key={word}>
          <Ext href={href}>{word}</Ext> - {rest}
          {word === "Controller" && <Ext href="https://hexdocs.pm/phoenix/channels.html">Channel</Ext>}
          {word === "Context" && <><Ext href={WIKI("API")}>API</Ext> layer</>}
        </li>
      ))}
    </ul>
    <p>
      In controllers, requests first run through the router before the controller. In{" "}
      <Ext href={L.channels}>channels</Ext>, routing is handled in the <Ext href={L.channels}>channel</Ext> handler
      since the connection is maintained between data transfers.
    </p>

    <h2>Front End (<Ext href={L.react}>React</Ext> / <Ext href={L.redux}>Redux</Ext>)</h2>
    <p>
      Primary state in <Ext href={L.stack}>Immutable stack</Ext> is handled through <Ext href={L.redux}>Redux</Ext>. When used with a <Ext href={L.hoc}>Higher Order</Ext>{" "}
      / <Ext href={L.render}>Render</Ext> pattern, the <Ext href={L.hoc}>higher order</Ext> component handles behavior and the <Ext href={L.render}>render</Ext> component
      handles rendering.
    </p>
    <figure className="df-figure">
      <HigherOrderDiagram />
    </figure>
    <p>
      When triggering a request, the <Ext href={L.hoc}>higher order</Ext> component fires the request from the request library and sets the
      data in global state. The state selector in the <Ext href={L.render}>render</Ext> component triggers a re-render with the new data.
    </p>
    <ol className="df-chain">
      {CHAIN.map(([Icon, lead, href, rest, restHref]) => (
        <li key={lead} className={ORANGE_STEPS.includes(lead) ? "df-chain-orange" : undefined}>
          <span className="df-chain-icon"><Icon /></span>
          <span>
            {href ? <Ext href={href}>{lead}</Ext> : lead}
            {restHref ? <LastWordLink text={rest} href={restHref} /> : rest}
          </span>
          <span className="df-chain-icon"><Icon /></span>
        </li>
      ))}
    </ol>

    <h2>Live Data (<Ext href={L.sse}>Server-Sent Events</Ext>)</h2>
    <p className="df-callout">
      <strong>Live data</strong> keeps every open client's state current without asking for it: each client holds one
      open <Ext href={L.socket}>socket</Ext>, and the server uses <Ext href={L.pubsub}>pub/sub</Ext> to{" "}
      <Ext href={L.pubsub}>publish</Ext> every change to the clients <Ext href={L.pubsub}>subscribed</Ext> to it.
    </p>
    <p>
      With a <Ext href={L.rest}>RESTful API</Ext> request, state only changes for the client that asked. The client sends a request, the server
      answers, and that answer is set in the client's <Ext href={L.store}>store</Ext>. Every other client keeps what it had until it asks again,
      so a list on one screen can be out of date the moment another user changes it.
    </p>
    <p>
      With live data, the client opens one long-lived stream over a single <Ext href={L.socket}>socket</Ext> when the
      component mounts, <Ext href={L.pubsub}>subscribing</Ext> to the records it reads. The server answers with the current records, then keeps
      the <Ext href={L.socket}>socket</Ext> open. From then on, whenever any client changes a record, the server uses{" "}
      <Ext href={L.pubsub}>pub/sub</Ext> to <Ext href={L.pubsub}>publish</Ext> that change to every{" "}
      <Ext href={L.pubsub}>subscribed</Ext> stream: what was created or updated, and what was deleted. Each client applies
      the change to its <Ext href={L.store}>store</Ext> the same way a request's response would, and the selector re-renders the component. No
      one refreshes, polls or refetches.
    </p>
    <p>
      Updates themselves still travel as ordinary <Ext href={L.rest}>RESTful API</Ext> requests. Live data only flows one way, from the server to the
      client, so it adds no new way to write: it is what everyone else hears after a write. Because the stream is plain{" "}
      <Ext href={L.http}>HTTP</Ext>, it passes through the same routes, proxies and auth as the{" "}
      <Ext href={L.rest}>API</Ext>.
    </p>
    <p>
      This mirrors <Ext href={L.liveView}>Phoenix LiveView</Ext>: the server mounts the current records, then handles
      each change and sends it to the client. Where <Ext href={L.liveView}>LiveView</Ext> sends a rendered <Ext href={L.html}>HTML</Ext> diff,
      live data sends the records themselves, so <Ext href={L.react}>React</Ext> and <Ext href={L.redux}>Redux</Ext> render them, and a <Ext href={L.liveView}>LiveView</Ext> page can show the same live
      data side by side.
    </p>
    <figure className="df-figure">
      <SseDiagram />
    </figure>

    <h2><Ext href={L.channels}>Channels</Ext></h2>
    <p>
      <Ext href={L.channels}>Phoenix channels</Ext> provide two way communication between the server and client. The client <Ext href={L.pubsub}>subscribes</Ext> to a <Ext href={L.topic}>topic</Ext>,
      like "chat#17" or "lobby", Then both the client and the server can broadcast messages in the <Ext href={L.topic}>topic</Ext> or send direct
      client&lt;=&gt;server messages. <Ext href={L.channels}>Channels</Ext> have the capacity to hold
      '<Ext href={L.channels}>channel</Ext> state' and share this state with
      connected nodes, although doing so can limit the scalability of the system. <Ext href={L.channels}>Channels</Ext> also have built-in clustering
      capabilities providing easy scalability for small to mid-range projects.
    </p>
    <p>
      The <Ext href={L.topic}>topic</Ext> is what sets <Ext href={L.channels}>channels</Ext> apart. Every client joined to a <Ext href={L.topic}>topic</Ext> shares it: any of them can push into it,
      and what one says, all of them hear. That fits rooms where everyone talks to everyone, such as chat, presence or
      a multiplayer game. Live data works the other way around. Each client <Ext href={L.pubsub}>subscribes</Ext> only to the records it
      reads, only the server <Ext href={L.pubsub}>publishes</Ext>, and clients still write through the{" "}
      <Ext href={L.rest}>RESTful API</Ext>, so no client speaks to another directly.
      Reach for <Ext href={L.channels}>Phoenix Channels</Ext> when clients need to talk to each other, and for live
      data when they only need to stay current.
    </p>
    <figure className="df-figure">
      <ChannelsDiagram />
    </figure>
  </div>
);
