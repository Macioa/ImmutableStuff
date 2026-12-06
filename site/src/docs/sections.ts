/**
 * The documentation outline shown in the docs flyout. Add a section or page here and it shows up
 * in the menu and gets its own page at /docs/<key>/; a page with `href` frames that file, the rest
 * show their `body` text.
 *
 * @module docs/sections
 * @example
 * ```ts
 * import { DOC_SECTIONS } from "./sections";
 * DOC_SECTIONS.map(({ title }) => title); // ["What? Why?", "Explainers", ...]
 * ```
 */

export type DocPage = {
  key: string;
  title: string;
  /** Meta description; falls back to body. */
  description?: string;
  body?: string;
  /** Path from the site root to a generated HTML file shown in a frame. */
  href?: string;
  /** Path from the site root to a figure shown above the body, with its alt text. */
  image?: { src: string; alt: string };
};

export type DocSection = {
  key: string;
  title: string;
  pages: DocPage[];
};

const placeholder = (topic: string) => `${topic}: coming soon. This page is a placeholder.`;

export const DOC_SECTIONS: DocSection[] = [
  {
    key: "what-why",
    title: "What? Why?",
    pages: [
      { key: "what", title: "What is the Immutable Stack?", body: placeholder("What it is") },
      { key: "why", title: "Why this stack?", body: placeholder("Why it exists") },
    ],
  },
  {
    key: "explainers",
    title: "Explainers",
    pages: [
      {
        key: "architecture",
        title: "Architecture",
        body: placeholder("Architecture"),
        image: {
          src: "architecture_evolution.svg",
          alt: "Phase 1 Client - Server, phase 2 Clustered, phase 3 Cloud, micro, or dedicated queues and apis",
        },
      },
      { key: "dataflow", title: "Data flow", body: placeholder("Data flow") },
      { key: "determinism", title: "Determinism", body: placeholder("Determinism") },
    ],
  },
  {
    key: "getting-started",
    title: "Getting Started",
    pages: [
      { key: "install", title: "Install", body: placeholder("Install") },
      { key: "first-project", title: "Your first project", body: placeholder("First project") },
    ],
  },
  {
    key: "commands",
    title: "Commands",
    pages: [
      { key: "init", title: "-init", body: placeholder("immutable -init") },
      { key: "gen", title: "-genfile / -gen", body: placeholder("immutable -genfile and -gen") },
      { key: "add", title: "-add_* commands", body: placeholder("immutable -add_*") },
    ],
  },
  {
    key: "deploy",
    title: "Release & Deploy",
    pages: [{ key: "release", title: "-release", body: placeholder("immutable -release") }],
  },
  {
    key: "module-docs",
    title: "Module Docs",
    pages: [
      { key: "internal", title: "Internal Modules", href: "module-docs/internal/index.html" },
      { key: "project", title: "Project Modules", href: "module-docs/project/landing.html" },
    ],
  },
];

export const findPage = (key: string) =>
  DOC_SECTIONS.flatMap(({ pages }) => pages).find((page) => page.key === key);
