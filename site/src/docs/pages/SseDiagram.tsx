/**
 * The live data (SSE) diagram on the State flow page: the same update as an API request, where only
 * the asking client changes, and as live data, where the server pushes it to every open client.
 *
 * @module docs/pages/SseDiagram
 * @example
 * ```tsx
 * <SseDiagram />
 * ```
 */

const Defs = ({ id }: { id: string }) => (
  <defs>
    <marker id={`${id}-hc`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L9 5 0 9z" fill="#61dafb"/></marker>
    <marker id={`${id}-ho`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="#ff4500"/></marker>
    <marker id={`${id}-hp`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="#b300ff"/></marker>
    <marker id={`${id}-hm`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="rgba(230,251,255,.6)"/></marker>
  </defs>
);

export const SseDiagram = () => (
  <svg className="ch-svg" viewBox="0 0 900 430" role="img" aria-label="An update through an API request compared with live data">
    <Defs id="sa"/>

    {/* API request */}
    <text x="225" y="28" textAnchor="middle" className="t">API request</text>
    <path d="M30 40H420" className="rule"/>
    <rect x="155" y="70" width="140" height="56" rx="10" className="box o"/><text x="225" y="103" textAnchor="middle" className="t">Server</text>
    <rect x="40" y="290" width="150" height="56" rx="10" className="box c"/><text x="115" y="323" textAnchor="middle" className="t">Client A</text>
    <rect x="260" y="290" width="150" height="56" rx="10" className="box c" style={{ opacity: 0.45 }}/><text x="335" y="323" textAnchor="middle" className="t" style={{ opacity: 0.45 }}>Client B</text>
    <path d="M95 286 C95 210 170 180 185 130" className="push" markerEnd="url(#sa-ho)"/>
    <text x="70" y="214" className="lbl mono">update</text>
    <path d="M215 130 C215 200 150 240 135 286" className="reply" markerEnd="url(#sa-hp)"/>
    <text x="190" y="250" className="lbl mono" style={{ fill: "#d27bff" }}>response</text>
    <text x="335" y="372" textAnchor="middle" className="lbl">stale until it asks again</text>

    {/* Live data */}
    <text x="675" y="28" textAnchor="middle" className="t" style={{ fill: "#61dafb" }}>Live data</text>
    <path d="M480 40H870" className="rule"/>
    <rect x="605" y="70" width="140" height="56" rx="10" className="box o"/><text x="675" y="103" textAnchor="middle" className="t">Server</text>
    <rect x="490" y="290" width="150" height="56" rx="10" className="box c"/><text x="565" y="323" textAnchor="middle" className="t">Client A</text>
    <rect x="710" y="290" width="150" height="56" rx="10" className="box c"/><text x="785" y="323" textAnchor="middle" className="t">Client B</text>
    <path d="M530 286 C530 210 610 180 630 130" className="push" markerEnd="url(#sa-ho)"/>
    <text x="500" y="214" className="lbl mono">update</text>
    <path d="M675 130V190" className="bc"/>
    <circle cx="675" cy="190" r="4.5" fill="#61dafb"/>
    <path d="M675 190 C675 240 600 250 590 286" className="bc" markerEnd="url(#sa-hc)"/>
    <path d="M675 190 C675 240 750 250 760 286" className="bc" markerEnd="url(#sa-hc)"/>
    <text x="690" y="180" className="lbl mono" style={{ fill: "#61dafb" }}>live data</text>
    <text x="675" y="372" textAnchor="middle" className="lbl">every open client updates at once</text>

    <g transform="translate(40 412)">
      <path d="M0 -4h24" className="push"/><text x="30" y="0" className="lbl">request (client to server)</text>
      <path d="M200 -4h24" className="reply"/><text x="230" y="0" className="lbl">response (to the requesting client)</text>
      <path d="M460 -4h24" className="bc"/><text x="490" y="0" className="lbl">live data (server to every open stream)</text>
    </g>
  </svg>
);
