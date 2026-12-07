/**
 * The written docs pages, by the `content` key a page sets in sections.ts. Kept apart from
 * sections.ts, which the Vite config also loads in Node, where components and CSS cannot load.
 *
 * @module docs/pages/index
 * @example
 * ```tsx
 * const Content = DOC_CONTENT["dataflow"]; // <Content />
 * ```
 */
import type { ComponentType } from "react";
import { Dataflow } from "./Dataflow";

export const DOC_CONTENT: Record<string, ComponentType> = { dataflow: Dataflow };
