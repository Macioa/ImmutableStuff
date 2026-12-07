/**
 * A state transition drawn as three steps: the last state, the change, the new state, e.g.
 * LAST_STATE => change(state) => NEW_STATE.
 *
 * @module docs/pages/StateFlow
 * @example
 * ```tsx
 * <StateFlow from="LAST_STATE" change="change(state)" to="NEW_STATE" />
 * ```
 */
import "./code.css";

export const StateFlow = ({ from, change, to }: { from: string; change: string; to: string }) => (
  <div className="state-flow" role="img" aria-label={`${from} => ${change} => ${to}`}>
    <span className="state-node state-last">{from}</span>
    <span className="state-arrow" aria-hidden="true" />
    <span className="state-node state-change">{change}</span>
    <span className="state-arrow" aria-hidden="true" />
    <span className="state-node state-new">{to}</span>
  </div>
);
