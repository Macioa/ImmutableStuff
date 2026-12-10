/**
 * The documentation outline the browser gets: section and page keys, titles, and which pages are
 * not written yet. No page text and no module lists: each docs page carries its own content
 * (doc_data.ts writes it in at build time) and the module lists load when their menu opens
 * (doc_loader.ts). Add a guide section or page here and it shows up in the menu and the footer
 * and gets its own page at /docs/<key>/; its text goes in doc_data.ts.
 *
 * @module docs/sections
 * @example
 * ```ts
 * import { DOC_SECTIONS } from "./sections";
 * DOC_SECTIONS.map(({ title }) => title); // ["...What? ...Why?", "Explainers", ...]
 * ```
 */

export type OutlinePage = {
  key: string;
  title: string;
  /** Not written yet: listed without a link. */
  pending?: boolean;
};

export type OutlineSection = { key: string; title: string; pages: OutlinePage[] };

/** Module Docs' two pages, each the landing of a module group: its data file name to its title. */
export const MODULE_GROUPS: Record<string, string> = {
  internal: "Internal Modules",
  project: "Project Modules",
};

export const MODULE_DOCS = "module-docs";

export const DOC_SECTIONS: OutlineSection[] = [
  {
    key: "what-why",
    title: "...What? ...Why?",
    pages: [{ key: "what-why", title: "...What? ...Why?", pending: true }],
  },
  {
    key: "explainers",
    title: "Explainers",
    pages: [
      { key: "composability", title: "Composability" },
      { key: "determinism", title: "Determinism vs Apparent Determinism (FP)" },
    ],
  },
  {
    key: "stack-doc",
    title: "Stack Doc",
    pages: [
      { key: "stateflow", title: "State flow" },
      { key: "architecture", title: "Architecture", pending: true },
      { key: "codegen", title: "Code Generation" },
      { key: "filestructure", title: "Immutable Stack File Structure" },
      { key: "react-liveview", title: "React & LiveView" },
      { key: "security", title: "Authentication & Security" },
    ],
  },
  {
    key: "getting-started",
    title: "Getting Started",
    pages: [{ key: "getting-started", title: "Getting Started", pending: true }],
  },
  {
    key: "vibe-guide",
    title: "Vibe Guide",
    pages: [
      { key: "vibe-agents", title: "Agent setup", pending: true },
      { key: "vibe-genfiles", title: "Prompting with genfiles", pending: true },
    ],
  },
  {
    key: "deploy",
    title: "Release & Deploy",
    pages: [{ key: "release", title: "-release", pending: true }],
  },
  {
    key: MODULE_DOCS,
    title: "Module Docs",
    pages: Object.entries(MODULE_GROUPS).map(([key, title]) => ({ key, title })),
  },
];

export const isPending = ({ pending }: OutlinePage) => pending === true;

export const docUrl = (root: string, key: string) => `${root}docs/${key}/`;
