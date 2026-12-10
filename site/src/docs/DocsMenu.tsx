/**
 * The documentation button, pinned top-left to mirror the account button, and its flyout: every
 * guide section from sections.ts as an expandable group, each page a real link to /docs/<key>/
 * (pages not written yet show disabled). Module Docs' two subsections, Internal Modules and
 * Project Modules, open into a submenu per ImmutableStack folder or generated app; those lists
 * are not in the bundle: each loads from docs-data/ the first time its submenu opens.
 * `root` is the path from the current page back to the site root; `page` is the current docs
 * page, whose section opens (and loads) with the flyout. The flyout starts open when the URL
 * carries ?docs, which is where /docs/ sends the reader.
 *
 * @module docs/DocsMenu
 * @example
 * ```tsx
 * <DocsMenu root="../../" page={{ key: "stateflow", title: "State flow", section: "stack-doc" }} />
 * ```
 */
import { useEffect, useState } from "react";
import { Avatar, ConfigProvider, Drawer, Menu } from "antd";
import { BookOutlined } from "@ant-design/icons";
import { authTheme } from "@components/auth/AuthModal";
import { DOC_SECTIONS, docUrl, isPending, MODULE_DOCS, MODULE_GROUPS, type OutlineSection } from "./sections";
import { useDocLists, type ListEntry, type PageData } from "./doc_loader";
import "./docs.css";

type Lists = Record<string, ListEntry[] | null>;

const GROUP_PREFIX = "group-";

// A guide section's menu key: apart from its pages' keys, since a one-page section shares its key
const SECTION_PREFIX = "section-";

const sectionMenuKey = (key: string) => `${SECTION_PREFIX}${key}`;

// The data file a submenu loads when opened: a group's folders or apps, or a folder's modules
const listOfMenuKey = (key: string) => {
  if (key.startsWith(SECTION_PREFIX)) return undefined;
  return key.startsWith(GROUP_PREFIX) ? key.slice(GROUP_PREFIX.length) : key;
};

const loadingItem = (key: string) => [{ key: `${key}-loading`, label: "Loading…", disabled: true }];

const pageLink = (root: string, key: string, label: string, title?: string) => ({
  key,
  label: (
    <a href={docUrl(root, key)} title={title}>
      {label}
    </a>
  ),
});

// A module's menu label drops the folder or app its section already names:
// "generators/init_react/gen_index" reads "init_react/gen_index" under generators
const moduleLabel = (sectionTitle: string, pageTitle: string) => {
  const prefix = `${sectionTitle.split(" · ").pop()}/`;
  return pageTitle.startsWith(prefix) ? pageTitle.slice(prefix.length) : pageTitle;
};

const guideSectionItem = (root: string) => ({ key, title, pages }: OutlineSection) => ({
  key: sectionMenuKey(key),
  label: title,
  children: pages.map((page) =>
    isPending(page) ? { key: page.key, label: page.title, disabled: true } : pageLink(root, page.key, page.title),
  ),
});

// A folder or app: its modules once loaded
const moduleSectionItem = (root: string, lists: Lists) => ({ key, title }: ListEntry) => ({
  key,
  label: title,
  children:
    lists[key]?.map((page) => pageLink(root, page.key, moduleLabel(title, page.title), page.title)) ??
    loadingItem(key),
});

// Internal or Project Modules: its overview, then its folders or apps once loaded
const moduleGroupItem = (root: string, lists: Lists) => (group: string) => ({
  key: `${GROUP_PREFIX}${group}`,
  label: MODULE_GROUPS[group],
  children: [
    pageLink(root, group, "Overview"),
    ...(lists[group]?.map(moduleSectionItem(root, lists)) ?? loadingItem(group)),
  ],
});

// Guide sections at the top level; module groups inside Module Docs
const menuItems = (root: string, lists: Lists) =>
  DOC_SECTIONS.map((section) =>
    section.key === MODULE_DOCS
      ? { key: sectionMenuKey(section.key), label: section.title, children: Object.keys(MODULE_GROUPS).map(moduleGroupItem(root, lists)) }
      : guideSectionItem(root)(section),
  );

// /docs/ lands on the home page with ?docs, asking for the flyout open
const openOnLoad = () => new URLSearchParams(window.location.search).has("docs");

// The open submenus for a page: its section, and for a module page Module Docs, its group and folder
const openKeysOf = (page?: PageData) => {
  const moduleDocs = sectionMenuKey(MODULE_DOCS);
  if (!page) return [sectionMenuKey(DOC_SECTIONS[0].key)];
  if (MODULE_GROUPS[page.key]) return [moduleDocs, `${GROUP_PREFIX}${page.key}`];
  if (page.group) return [moduleDocs, `${GROUP_PREFIX}${page.group}`, page.section ?? ""];
  return [sectionMenuKey(page.section ?? DOC_SECTIONS[0].key)];
};

export const DocsMenu = ({ root, page }: { root: string; page?: PageData }) => {
  const [open, setOpen] = useState(openOnLoad),
    { lists, load } = useDocLists(root),
    initialOpen = openKeysOf(page),
    loadOpened = (keys: string[]) =>
      keys.map(listOfMenuKey).forEach((list) => list && load(list));

  // A module page's own group and folder start open, so their lists load with the page
  useEffect(() => loadOpened(initialOpen), []);

  return (
    <div className="docs-menu">
      <ConfigProvider theme={authTheme}>
        <button
          type="button"
          className="user-menu-trigger"
          aria-label="Documentation"
          onClick={() => setOpen(true)}
        >
          <Avatar icon={<BookOutlined />} className="user-menu-avatar signed-in" size="large" />
        </button>
        <button type="button" className="docs-label" onClick={() => setOpen(true)}>
          {/* DO / CS split tone; data-text feeds the glitch slices */}
          <span className="docs-label-text" data-text="Docs">
            <span className="docs-label-do">Do</span>
            <span className="docs-label-cs">cs</span>
          </span>
        </button>
        <Drawer
          title="Documentation"
          placement="left"
          open={open}
          onClose={() => setOpen(false)}
          width={380}
          className="docs-drawer"
        >
          <Menu
            mode="inline"
            items={menuItems(root, lists)}
            selectedKeys={page ? [page.key] : []}
            defaultOpenKeys={initialOpen}
            onOpenChange={loadOpened}
            // A click anywhere on the row goes to the page, not only on its text
            onClick={({ key, domEvent }) =>
              (domEvent.target as HTMLElement).closest("a") || window.location.assign(docUrl(root, key))
            }
          />
        </Drawer>
      </ConfigProvider>
    </div>
  );
};
