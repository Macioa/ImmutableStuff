/**
 * The documentation button, pinned top-left to mirror the account button, and its flyout: every
 * section from sections.ts as an expandable group, each page a real link to /docs/<key>/ (pages not
 * written yet show disabled). Module
 * Docs' two subsections, Internal Modules and Project Modules, open into a submenu per
 * ImmutableStack folder or generated app, listing every module.
 * `root` is the path from the current page back to the site root. The flyout starts open when the
 * URL carries ?docs, which is where /docs/ sends the reader.
 *
 * @module docs/DocsMenu
 * @example
 * ```tsx
 * <DocsMenu root="../../" current="why" />
 * ```
 */
import { useState } from "react";
import { Avatar, ConfigProvider, Drawer, Menu } from "antd";
import { BookOutlined } from "@ant-design/icons";
import { authTheme } from "@components/auth/AuthModal";
import { DOC_SECTIONS, isPending, PROJECT_GROUP, sectionOfPage, STACK_GROUP, type DocSection } from "./sections";
import "./docs.css";

// A module's menu label drops the folder or app its section already names:
// "generators/init_react/gen_index" reads "init_react/gen_index" under generators
const menuLabel = ({ title, group }: DocSection, pageTitle: string) => {
  const prefix = `${title.split(" · ").pop()}/`;
  return group && pageTitle.startsWith(prefix) ? pageTitle.slice(prefix.length) : pageTitle;
};

const sectionItem = (root: string) => (section: DocSection) => ({
  key: section.key,
  label: section.title,
  children: section.pages.map((page) =>
    isPending(page)
      ? { key: page.key, label: page.title, disabled: true }
      : {
          key: page.key,
          label: (
            <a href={pageUrl(root, page.key)} title={page.title}>
              {menuLabel(section, page.title)}
            </a>
          ),
        },
  ),
});

// Module Docs' two pages each open into their module sections: Internal Modules into the
// ImmutableStack folders, Project Modules into the generated apps
const MODULE_GROUPS: Record<string, string> = { internal: STACK_GROUP, project: PROJECT_GROUP };

const groupKey = (group: string) => `group-${group.replace(/\W+/g, "-").toLowerCase()}`;

const pageLink = (root: string, { key, title }: { key: string; title: string }) => ({
  key,
  label: <a href={pageUrl(root, key)}>{title}</a>,
});

// A Module Docs page as a submenu: its overview link, then a submenu per folder or app
const moduleGroupItem = (root: string, page: DocSection["pages"][number]) => {
  const group = MODULE_GROUPS[page.key];
  if (!group) return pageLink(root, page);
  return {
    key: groupKey(group),
    label: page.title,
    children: [
      pageLink(root, { key: page.key, title: "Overview" }),
      ...DOC_SECTIONS.filter((section) => section.group === group).map(sectionItem(root)),
    ],
  };
};

// Guide sections at the top level; module sections inside Module Docs
const menuItems = (root: string) =>
  DOC_SECTIONS.filter(({ group }) => !group).map((section) =>
    section.key === "module-docs"
      ? { key: section.key, label: section.title, children: section.pages.map((page) => moduleGroupItem(root, page)) }
      : sectionItem(root)(section),
  );

const pageUrl = (root: string, key: string) => `${root}docs/${key}/`;

// /docs/ lands on the home page with ?docs, asking for the flyout open
const openOnLoad = () => new URLSearchParams(window.location.search).has("docs");

// The open submenus for a page: its section, and for a module page Module Docs and its subsection
const openKeysOf = (pageKey?: string) => {
  const section = sectionOfPage(pageKey),
    moduleGroup = pageKey && MODULE_GROUPS[pageKey];
  if (moduleGroup) return ["module-docs", groupKey(moduleGroup)];
  if (!section) return ["what-why"];
  return section.group ? ["module-docs", groupKey(section.group), section.key] : [section.key];
};

export const DocsMenu = ({ root, current }: { root: string; current?: string }) => {
  const [open, setOpen] = useState(openOnLoad);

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
          // Links stay in the DOM while closed, so crawlers can follow them
          forceRender
        >
          <Menu
            mode="inline"
            items={menuItems(root)}
            selectedKeys={current ? [current] : []}
            defaultOpenKeys={openKeysOf(current)}
            forceSubMenuRender
            // A click anywhere on the row goes to the page, not only on its text
            onClick={({ key, domEvent }) =>
              (domEvent.target as HTMLElement).closest("a") ||
              window.location.assign(pageUrl(root, key))
            }
          />
        </Drawer>
      </ConfigProvider>
    </div>
  );
};
