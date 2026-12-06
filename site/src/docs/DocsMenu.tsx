/**
 * The documentation button, pinned top-left to mirror the account button, and its flyout: every
 * section from sections.ts as an expandable group, each page a real link to /docs/<key>/.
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
import { DOC_SECTIONS } from "./sections";
import "./docs.css";

const menuItems = (root: string) =>
  DOC_SECTIONS.map(({ key, title, pages }) => ({
    key,
    label: title,
    children: pages.map((page) => ({
      key: page.key,
      label: <a href={pageUrl(root, page.key)}>{page.title}</a>,
    })),
  }));

const pageUrl = (root: string, key: string) => `${root}docs/${key}/`;

// /docs/ lands on the home page with ?docs, asking for the flyout open
const openOnLoad = () => new URLSearchParams(window.location.search).has("docs");

const sectionOf = (pageKey?: string) =>
  DOC_SECTIONS.find(({ pages }) => pages.some(({ key }) => key === pageKey))?.key ?? "what-why";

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
          width={320}
          className="docs-drawer"
          // Links stay in the DOM while closed, so crawlers can follow them
          forceRender
        >
          <Menu
            mode="inline"
            items={menuItems(root)}
            selectedKeys={current ? [current] : []}
            defaultOpenKeys={[sectionOf(current)]}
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
