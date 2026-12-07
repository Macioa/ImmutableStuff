/**
 * FRONT and BACK side by side: Higher Order Component over Render Component, Controller over
 * View, each pair joined by a downward arrow, as in composability.md.
 *
 * @module docs/pages/MirrorDiagram
 * @example
 * ```tsx
 * <MirrorDiagram />
 * ```
 */
import { Icons, Markers } from "./diagram_icons";

type Tone = "cyan" | "orange";

// One box in a column, with its icon and label centred
const Box = ({ x, y, label, icon, tone }: { x: number; y: number; label: string; icon: string; tone: Tone }) => (
  <g className={`df-pill df-${tone}`}>
    <rect x={x} y={y} width={240} height={52} rx={12} />
    <use href={`#${icon}`} x={x + 18} y={y + 15} width={22} height={22} />
    <text x={x + 130} y={y + 31} textAnchor="middle">{label}</text>
  </g>
);

// A column: its heading, the top box, the arrow, the bottom box
const Column = ({ x, title, top, bottom, tone }: {
  x: number; title: string; top: [string, string]; bottom: [string, string]; tone: Tone;
}) => (
  <g>
    <text x={x + 120} y={34} textAnchor="middle" className={`mirror-head mirror-${tone}`}>{title}</text>
    <Box x={x} y={52} label={top[0]} icon={top[1]} tone={tone} />
    <path d={`M${x + 120} 106 V150`} className="df-edge df-edge-strong" markerEnd="url(#df-head)" />
    <Box x={x} y={154} label={bottom[0]} icon={bottom[1]} tone={tone} />
  </g>
);

export const MirrorDiagram = () => (
  <svg className="df-svg df-svg-small mirror-svg" viewBox="0 0 640 226" role="img" aria-label="FRONT: Higher Order Component to Render Component. BACK: Controller to View">
    <defs>
      <Icons />
      <Markers />
    </defs>
    <Column x={30} title="FRONT" top={["Higher Order Component", "i-component"]} bottom={["Render Component", "i-screen"]} tone="cyan" />
    <path d="M320 20 V210" className="mirror-divider" />
    <Column x={370} title="BACK" top={["Controller", "i-fork"]} bottom={["View", "i-doc"]} tone="orange" />
  </svg>
);
