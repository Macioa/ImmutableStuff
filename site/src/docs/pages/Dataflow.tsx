/**
 * The Data flow docs page: the text of dataflow.md as written, with its diagrams and examples
 * redrawn in the site theme.
 *
 * @module docs/pages/Dataflow
 * @example
 * ```tsx
 * <Dataflow />
 * ```
 */
import { DataflowDiagram } from "./DataflowDiagram";
import { HigherOrderDiagram } from "./HigherOrderDiagram";
import { ChannelsDiagram } from "./ChannelsDiagram";
import "./dataflow.css";

const METHODS = [
  ["Request", "Half-Duplex", "HTTP (TCP)", "Router / Controller"],
  ["Channel", "Full-Duplex", "WEBSOCKET (TCP)", "Channel Handler"],
];

const CHAIN = [
  "Higher Order Component",
  "Request (Request API)",
  "Reducer (set state)",
  "Store (global app store)",
  "Selector (select data from global state)",
  "Render Component",
];

export const Dataflow = () => (
  <div className="df-doc">
    <h2 className="df-subtitle">(in Immutable Stack)</h2>
    <p>
      Dataflow in the ImmutableStack centers around principles of{" "}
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
        {METHODS.map((row) => (
          <tr key={row[0]}>
            {row.map((cell) => <td key={cell}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>

    <figure className="df-figure">
      <DataflowDiagram />
    </figure>

    <h2>Back End (Elixir / Phoenix)</h2>
    <p>Data flow in Phoenix follows a standard MVCC pattern:</p>
    <ul>
      <li>Model - Ecto Schema for data definitions, life cycles, and validations</li>
      <li>View - JSON Handler for standardized responses</li>
      <li>Context - internal API layer</li>
      <li>Controller - Controller or Channel</li>
    </ul>
    <p>
      In controllers, requests first run through the router before the controller. In channels, routing is handled in
      the channel handler since the connection is maintained between data transfers.
    </p>

    <h2>Front End (React / Redux)</h2>
    <p>
      Primary state in Immutable stack is handled through Redux. When used with a Higher Order / Render pattern, the
      higher order component handles behavior and the render component handles rendering.
    </p>
    <figure className="df-figure">
      <HigherOrderDiagram />
    </figure>
    <p>
      When triggering a request, the higher order component fires the request from the request library and sets the
      data in global state. The state selector in the render component triggers a re-render with the new data.
    </p>
    <ol className="df-chain">
      {CHAIN.map((step) => <li key={step}>{step}</li>)}
    </ol>

    <h2>Channels</h2>
    <p>
      Phoenix channels provide two way communication between the server and client. The client subscribes to a topic,
      like "chat#17" or "lobby", Then both the client and the server can broadcast messages in the topic or send direct
      client&lt;=&gt;server messages. Channels have the capacity to hold 'channel state' and share this state with
      connected nodes, although doing so can limit the scalability of the system. Channels also have built-in clustering
      capabilities providing easy scalability for small to mid-range projects. These features make Phoenix Channels a
      popular choice for live data feeds.
    </p>
    <figure className="df-figure">
      <ChannelsDiagram />
    </figure>
  </div>
);
