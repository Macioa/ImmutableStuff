/**
 * The Higher Order Component diagram, redrawn from higherorder.drawio in the site theme: Fetch Data
 * and Set State inside the higher order component, Set State into the data store, the data store
 * into the render component.
 *
 * @module docs/pages/HigherOrderDiagram
 * @example
 * ```tsx
 * <HigherOrderDiagram />
 * ```
 */
import { Icons, Markers } from "./diagram_icons";

export const HigherOrderDiagram = () => (
  <svg className="df-svg df-svg-small" viewBox="0 0 760 250" role="img" aria-label="Higher Order Component">
    <defs>
      <Icons />
      <Markers />
    </defs>

    {/* Higher Order Component ⊃ Fetch Data, Set State */}
    <g className="df-card df-cyan">
      <rect x={10} y={20} width={260} height={210} rx={10} />
      <path d="M10 54 H270" className="df-card-rule" />
      <text x={140} y={42} textAnchor="middle" className="df-card-title">Higher Order Component</text>
    </g>
    <text x={140} y={92} textAnchor="middle" className="df-row">Fetch Data</text>
    <path d="M60 110 H220" className="df-edge df-edge-strong" markerStart="url(#df-head)" markerEnd="url(#df-head)" />
    <text x={140} y={162} textAnchor="middle" className="df-row">Set State</text>

    {/* Set State → DATA STORE → Render Component */}
    <path d="M60 180 H318" className="df-edge df-edge-strong" markerEnd="url(#df-head)" />
    <g className="df-pill df-orange">
      <rect x={322} y={140} width={130} height={80} rx={14} />
      <use href="#i-layers" x={372} y={150} width={28} height={28} />
      <text x={387} y={200} textAnchor="middle">DATA STORE</text>
    </g>
    <path d="M452 180 H518" className="df-edge df-edge-strong" markerEnd="url(#df-head)" />

    {/* Render Component ⊃ RENDER */}
    <g className="df-card df-cyan">
      <rect x={522} y={60} width={228} height={170} rx={10} />
      <path d="M522 94 H750" className="df-card-rule" />
      <text x={636} y={82} textAnchor="middle" className="df-card-title">Render Component</text>
    </g>
    <g className="df-render">
      <use href="#i-screen" x={606} y={110} width={60} height={60} />
      <text x={636} y={200} textAnchor="middle">RENDER</text>
    </g>
  </svg>
);
