/**
 * The written docs pages, by the `content` key a page sets in doc_data.ts. Each loads on its own
 * page only: a lazy import gives every written page its own chunk, so no page's text, diagrams or
 * CSS ship with another page or the home page.
 *
 * @module docs/pages/index
 * @example
 * ```tsx
 * const Content = DOC_CONTENT["stateflow"]; // <Suspense><Content /></Suspense>
 * ```
 */
import { lazy, type ComponentType, type LazyExoticComponent } from "react";

export const DOC_CONTENT: Record<string, LazyExoticComponent<ComponentType>> = {
  stateflow: lazy(() => import("./Dataflow").then(({ Dataflow }) => ({ default: Dataflow }))),
  determinism: lazy(() => import("./Determinism").then(({ Determinism }) => ({ default: Determinism }))),
  filestructure: lazy(() => import("./FileStructure").then(({ FileStructure }) => ({ default: FileStructure }))),
  codegen: lazy(() => import("./CodeGeneration").then(({ CodeGeneration }) => ({ default: CodeGeneration }))),
  composability: lazy(() => import("./Composability").then(({ Composability }) => ({ default: Composability }))),
  security: lazy(() => import("./Security").then(({ Security }) => ({ default: Security }))),
  "react-liveview": lazy(() => import("./LiveView").then(({ LiveView }) => ({ default: LiveView }))),
};
