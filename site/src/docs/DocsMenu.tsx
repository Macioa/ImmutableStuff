/**
 * The documentation button, pinned top-left to mirror the account button, and its flyout: every
 * section from sections.ts as an expandable group. Picking a page hands its key to onSelect.
 *
 * @module docs/DocsMenu
 * @example
 * ```tsx
 * <DocsMenu onSelect={(key) => setPage(key)} />
 * ```
 */
import { useState } from "react";
import { Avatar, ConfigProvider, Drawer, Menu } from "antd";
import { BookOutlined } from "@ant-design/icons";
import { authTheme } from "@components/auth/AuthModal";
import { DOC_SECTIONS } from "./sections";
import "./docs.css";

const MENU_ITEMS = DOC_SECTIONS.map(({ key, title, pages }) => ({
  key,
  label: title,
  children: pages.map((page) => ({ key: page.key, label: page.title })),
}));

export const DocsMenu = ({ onSelect }: { onSelect: (key: string) => void }) => {
  const [open, setOpen] = useState(false),
    pick = ({ key }: { key: string }) => (onSelect(key), setOpen(false));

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
          Docs
        </button>
        <Drawer
          title="Documentation"
          placement="left"
          open={open}
          onClose={() => setOpen(false)}
          width={320}
          className="docs-drawer"
        >
          <Menu mode="inline" items={MENU_ITEMS} onClick={pick} defaultOpenKeys={["what-why"]} />
        </Drawer>
      </ConfigProvider>
    </div>
  );
};
