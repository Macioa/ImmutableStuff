/**
 * Every docs page in full, for the build only (vite_doc_pages.ts): the outline from sections.ts
 * with each page's text, figure or frame, plus the module pages from modules_internal.json and
 * modules_project.json (written by scripts/module_docs.mjs), one section per ImmutableStack folder
 * and per generated app. The site never imports this, so none of it ships in a bundle: each page
 * gets its own content written into its HTML, and the module lists become small files under
 * docs-data/ that the menu and footer fetch when opened.
 *
 * @module docs/doc_data
 * @example
 * ```ts
 * import { DOC_PAGES, groupList } from "./src/docs/doc_data.ts";
 * groupList("internal"); // [{ key: "stack-assets", title: "assets", first: "stack-assets-index", count: 1 }, ...]
 * ```
 */
import INTERNAL_MODULES from "./modules_internal.json" with { type: "json" };
import PROJECT_MODULES from "./modules_project.json" with { type: "json" };
import { DOC_SECTIONS, MODULE_GROUPS, type OutlinePage } from "./sections.ts";

export type DocPage = OutlinePage & {
  /** Meta description; falls back to body. */
  description?: string;
  body?: string;
  /** Path from the site root to a generated HTML file shown in a frame. */
  href?: string;
  /** Path from the site root to a figure shown above the body, with its alt text. */
  image?: { src: string; alt: string };
  /** A written page's component in docs/pages/index.ts, shown in place of body. */
  content?: string;
};

export type DocSection = {
  key: string;
  title: string;
  /** Module sections: the MODULE_GROUPS key of the group they sit in. */
  group?: string;
  pages: DocPage[];
};

/** One module from scripts/module_docs.mjs: its section, page key, name and generated page. */
type ModuleEntry = { section: string; key: string; title: string; href: string };

/** A module group's list entry: a folder or app, its first page and how many modules it has. */
export type GroupEntry = { key: string; title: string; first: string; count: number };

const placeholder = (topic: string) => `${topic}: coming soon. This page is a placeholder.`;

// Each guide page's text beyond its outline entry; a pending page defaults to a placeholder
const GUIDE_CONTENT: Record<string, Partial<DocPage>> = {
  "what-why": { body: placeholder("What it is and why it exists") },
  architecture: {
    image: {
      src: "architecture_evolution.svg",
      alt: "Client - Server, then Clustered, then Cloud, Micro, or Dedicated Queues and APIs",
    },
  },
  stateflow: {
    description:
      "State flow in the ImmutableStack centers around principles of determinism and composability: RESTful API requests, live data over a socket with pub/sub, and Phoenix channels.",
    content: "stateflow",
  },
  determinism: {
    description:
      'The term "deterministic" applies to any process that, when given the exact same conditions, yields the exact same result.',
    content: "determinism",
  },
  codegen: {
    description:
      "Code generation in Immutable Stack combines deterministic flows with agentic coding: a built in MCP, ADE agnostic rulesets, Graphify navigation and a templated genfile entity generator.",
    content: "codegen",
  },
  filestructure: {
    description:
      "The Immutable Stack is generated with Phoenix's umbrella app generator. Code is divided into three categories in the app folder.",
    content: "filestructure",
  },
  "react-liveview": {
    description:
      "React and Phoenix LiveView in the Immutable Stack: generated live data follows LiveView patterns, so one generated stream serves a React UI over SSE and a LiveView page alike.",
    content: "react-liveview",
  },
  composability: {
    description:
      "Software Composability is the degree to which components of a software can be rearranged without additional process edits.",
    content: "composability",
  },
  security: {
    description:
      "Authentication and security in the Immutable Stack: Infisical secrets, service isolation, account security, tag/group access, cookie-only PASETO tokens and the secure vault.",
    content: "security",
  },
  "getting-started": { body: placeholder("Install and your first project") },
  release: { body: placeholder("immutable -release") },
  internal: { href: "module-docs/internal/index.html" },
  project: { href: "module-docs/project/landing.html" },
};

const guidePage = (page: OutlinePage): DocPage => ({
  ...(page.pending ? { body: placeholder(page.title) } : {}),
  ...page,
  ...GUIDE_CONTENT[page.key],
});

const sectionKey = (prefix: string, title: string) =>
  `${prefix}-${title.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase()}`;

const modulePage = (group: string) => ({ key, title, href }: ModuleEntry): DocPage => ({
  key,
  title,
  href,
  description: `${title}: ${group === "internal" ? "ImmutableStack" : "generated project"} module docs`,
});

// Module entries as sections, one per folder or app, in the order the index lists them
const moduleSections = (entries: ModuleEntry[], { prefix, group }: { prefix: string; group: string }) =>
  [...new Set(entries.map(({ section }) => section))].map(
    (title): DocSection => ({
      key: sectionKey(prefix, title),
      title,
      group,
      pages: entries.filter(({ section }) => section === title).map(modulePage(group)),
    }),
  );

export const ALL_SECTIONS: DocSection[] = [
  ...DOC_SECTIONS.map((section) => ({ ...section, pages: section.pages.map(guidePage) })),
  ...moduleSections(INTERNAL_MODULES, { prefix: "stack", group: "internal" }),
  ...moduleSections(PROJECT_MODULES, { prefix: "project", group: "project" }),
];

export const DOC_PAGES = ALL_SECTIONS.flatMap(({ pages }) => pages);

const MODULE_SECTIONS = ALL_SECTIONS.filter(({ group }) => group);

export const findPage = (key: string) => DOC_PAGES.find((page) => page.key === key);

export const sectionOfPage = (pageKey?: string) =>
  ALL_SECTIONS.find(({ pages }) => pages.some(({ key }) => key === pageKey));

/** A module group's folders or apps, for docs-data/<group>.json. */
export const groupList = (group: string): GroupEntry[] =>
  MODULE_SECTIONS.filter((section) => section.group === group).map(({ key, title, pages }) => ({
    key,
    title,
    first: pages[0].key,
    count: pages.length,
  }));

/** A folder's or app's module pages, for docs-data/<section>.json. */
const sectionList = ({ pages }: DocSection) => pages.map(({ key, title }) => ({ key, title }));

/** The data files the build writes and dev serves: one per module group and per module section. */
export const dataFiles = (): Record<string, unknown> =>
  Object.fromEntries([
    ...Object.keys(MODULE_GROUPS).map((group) => [group, groupList(group)]),
    ...MODULE_SECTIONS.map((section) => [section.key, sectionList(section)]),
  ]);

/** What a page's HTML carries for DocPage (see doc_loader.ts PageData): its content and place. */
export const pageData = (page: DocPage) => {
  const section = sectionOfPage(page.key),
    { pending: _pending, description: _description, ...content } = page;
  return { ...content, section: section?.key, sectionTitle: section?.title, group: section?.group };
};

/**
 * The sections a page's prerendered link index lists: every guide page, and of the module
 * sections only the page's own; the other module sections show their first page, so the index
 * stays short on each of the hundreds of module pages.
 */
export const indexSections = (pageKey?: string): DocSection[] => {
  const own = sectionOfPage(pageKey)?.key;
  return ALL_SECTIONS.map((section) =>
    !section.group || section.key === own ? section : { ...section, pages: section.pages.slice(0, 1) },
  );
};
