/**
 * The documentation outline shown in the docs flyout. Add a section or page here and it shows up
 * in the menu and gets its own page at /docs/<key>/; a page with `href` frames that file, the rest
 * show their `body` text. The module sections come from modules_internal.json and
 * modules_project.json (written by scripts/module_docs.mjs): one section per ImmutableStack folder
 * and per generated app, one page per module.
 *
 * @module docs/sections
 * @example
 * ```ts
 * import { DOC_SECTIONS } from "./sections";
 * DOC_SECTIONS.map(({ title }) => title); // ["What? Why?", "Explainers", ...]
 * ```
 */
import INTERNAL_MODULES from "./modules_internal.json" with { type: "json" };
import PROJECT_MODULES from "./modules_project.json" with { type: "json" };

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
  /** Module sections sit in Module Docs under Internal Modules (ImmutableStack) or Project Modules. */
  group?: string;
  pages: DocPage[];
};

/** One module from scripts/module_docs.mjs: its section, page key, name and generated page. */
type ModuleEntry = { section: string; key: string; title: string; href: string };

export const STACK_GROUP = "Internal Modules";
export const PROJECT_GROUP = "Project Modules";

const sectionKey = (prefix: string, title: string) =>
  `${prefix}-${title.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase()}`;

const modulePage = (group: string) => ({ key, title, href }: ModuleEntry): DocPage => ({
  key,
  title,
  href,
  description: `${title}: ${group === STACK_GROUP ? "ImmutableStack" : "generated project"} module docs`,
});

// Module entries as sections, one per folder or app, in the order the index lists them
const moduleSections = (
  entries: ModuleEntry[],
  { prefix, group }: { prefix: string; group: string },
): DocSection[] =>
  [...new Set(entries.map(({ section }) => section))].map((title) => ({
    key: sectionKey(prefix, title),
    title,
    group,
    pages: entries.filter(({ section }) => section === title).map(modulePage(group)),
  }));

const PLACEHOLDER_NOTE = "This page is a placeholder.";

const placeholder = (topic: string) => `${topic}: coming soon. ${PLACEHOLDER_NOTE}`;

/** A page not written yet: the menu and the link index show its title without a link. */
export const isPending = ({ body, href }: DocPage) => !href && (body?.endsWith(PLACEHOLDER_NOTE) ?? false);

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
          alt: "Client - Server, then Clustered, then Cloud, Micro, or Dedicated Queues and APIs",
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
  ...moduleSections(INTERNAL_MODULES, { prefix: "stack", group: STACK_GROUP }),
  ...moduleSections(PROJECT_MODULES, { prefix: "project", group: PROJECT_GROUP }),
];

export const DOC_PAGES = DOC_SECTIONS.flatMap(({ pages }) => pages);

export const findPage = (key: string) => DOC_PAGES.find((page) => page.key === key);

export const sectionOfPage = (pageKey?: string) =>
  DOC_SECTIONS.find(({ pages }) => pages.some(({ key }) => key === pageKey));

/**
 * The sections a page's link index lists: every page of the guide sections, and of the module
 * sections only the page's own; the other module sections show their first page, so the index
 * stays short on each of the hundreds of module pages.
 */
export const indexSections = (pageKey?: string): DocSection[] => {
  const own = sectionOfPage(pageKey)?.key;
  return DOC_SECTIONS.map((section) =>
    !section.group || section.key === own ? section : { ...section, pages: section.pages.slice(0, 1) },
  );
};
