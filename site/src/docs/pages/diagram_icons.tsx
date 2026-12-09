/**
 * Line icons and arrowheads shared by the docs diagrams, as SVG symbols drawn in currentColor:
 * database, gear (worker), two-way and one-way arrows (channel, request), fork (router), layers
 * (store), merge (reducers), filter (selectors), send (dispatch), component (stateful widget), document (view), folder, phone (mobile), key (keys) and screen (render).
 *
 * @module docs/pages/diagram_icons
 * @example
 * ```tsx
 * <svg><defs><Icons /><Markers /></defs><use href="#i-gear" width={16} height={16} /></svg>
 * ```
 */
const LINE = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Icons = () => (
  <>
    <symbol id="i-db" viewBox="0 0 64 78">
      <g {...LINE} strokeWidth={2.2}>
        <ellipse cx={32} cy={12} rx={28} ry={9} />
        <path d="M4 12 V66 C4 71 16 75 32 75 C48 75 60 71 60 66 V12" />
        <path d="M4 30 C4 35 16 39 32 39 C48 39 60 35 60 30" />
        <path d="M4 48 C4 53 16 57 32 57 C48 57 60 53 60 48" />
      </g>
    </symbol>
    <symbol id="i-gear" viewBox="0 0 24 24">
      <g {...LINE}>
        <circle cx={12} cy={12} r={3.2} />
        <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
        <circle cx={12} cy={12} r={6.5} />
      </g>
    </symbol>
    <symbol id="i-duplex" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M3 8h17M16 4l4 4-4 4" />
        <path d="M21 16H4M8 12l-4 4 4 4" />
      </g>
    </symbol>
    <symbol id="i-oneway" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M3 12h17M15 7l5 5-5 5" />
      </g>
    </symbol>
    <symbol id="i-fork" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M12 21V12M12 12L5 4M12 12l7-8M5 4v4M5 4h4M19 4v4M19 4h-4" />
      </g>
    </symbol>
    <symbol id="i-layers" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 12l9 5 9-5M3 16l9 5 9-5" />
      </g>
    </symbol>
    <symbol id="i-merge" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M4 4l8 8 8-8M12 12v9M8 17l4 4 4-4" />
      </g>
    </symbol>
    <symbol id="i-filter" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M3 4h18l-7 8v7l-4 2v-9L3 4z" />
      </g>
    </symbol>
    <symbol id="i-send" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />
      </g>
    </symbol>
    <symbol id="i-component" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M12 2.5l8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5z" />
        <path d="M3.5 7.25L12 12l8.5-4.75M12 12v9.5" />
      </g>
    </symbol>
    <symbol id="i-doc" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M6 2.5h8l4.5 4.5v14.5H6z" />
        <path d="M14 2.5V7h4.5M9 12h6M9 15.5h6M9 19h4" />
      </g>
    </symbol>
    <symbol id="i-folder" viewBox="0 0 24 24">
      <g {...LINE}>
        <path d="M2.5 6.5a2 2 0 0 1 2-2h5l2 2.5h8a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z" />
      </g>
    </symbol>
    <symbol id="i-phone" viewBox="0 0 24 24">
      <g {...LINE}>
        <rect x={6.5} y={2.5} width={11} height={19} rx={2} />
        <path d="M10.5 18.5h3" />
      </g>
    </symbol>
    <symbol id="i-key" viewBox="0 0 24 24">
      <g {...LINE}>
        <circle cx={8} cy={15} r={4} />
        <path d="M11 12l9-9M16 7l3 3M14 9l2 2" />
      </g>
    </symbol>
    <symbol id="i-screen" viewBox="0 0 24 24">
      <g {...LINE}>
        <rect x={2.5} y={4} width={19} height={13} rx={2} />
        <path d="M8 21h8M12 17v4" />
      </g>
    </symbol>
  </>
);

export const Markers = () => (
  <>
    <marker id="df-head" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
      <path d="M0 1 L9 5 L0 9 z" className="df-head" />
    </marker>
    <marker id="df-head-dashed" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
      <path d="M0 1 L9 5 L0 9 z" className="df-head-dashed" />
    </marker>
    <marker id="df-head-live" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
      <path d="M0 1 L9 5 L0 9 z" className="df-head-live" />
    </marker>
  </>
);
