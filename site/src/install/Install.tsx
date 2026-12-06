/**
 * The compact install panel: Windows, macOS and Linux icons; picking one swaps them for its one-line
 * install command (from imm_stack_install) with a copy button and a back button.
 *
 * @module install/Install
 * @example
 * ```tsx
 * <Install />
 * ```
 */
import { useState } from "react";
import {
  AppleFilled,
  CheckOutlined,
  CopyOutlined,
  RollbackOutlined,
  WindowsFilled,
} from "@ant-design/icons";
import "./install.css";

/** Off until the installer ships: the OS buttons show dimmed, like the signed-out avatar. */
const INSTALL_ENABLED = false;

const RAW = "https://raw.githubusercontent.com/Macioa/imm_stack_install/main";

const LinuxIcon = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
    <path d="M12 2c-2.2 0-3.6 1.9-3.6 4.4 0 1.3.3 2.2-.4 3.4-.9 1.5-2.8 3.6-3 6.3-.1 1.3.4 2.2 1.2 2.6-.2.9.2 2 1.4 2.3 1.2.3 2.4-.2 3.4-.9.6.2 1.3.3 2 .3s1.4-.1 2-.3c1 .7 2.2 1.2 3.4.9 1.2-.3 1.6-1.4 1.4-2.3.8-.4 1.3-1.3 1.2-2.6-.2-2.7-2.1-4.8-3-6.3-.7-1.2-.4-2.1-.4-3.4C15.6 3.9 14.2 2 12 2Zm-1.4 4a.8 1 0 1 1 0 2 .8 1 0 0 1 0-2Zm2.8 0a.8 1 0 1 1 0 2 .8 1 0 0 1 0-2ZM12 8.6c.9 0 1.9.5 1.9.9 0 .5-1 1.1-1.9 1.1s-1.9-.6-1.9-1.1c0-.4 1-.9 1.9-.9Zm-2.6 3.6c.8.7 1.7 1 2.6 1s1.8-.3 2.6-1c.9 1.4 1.6 2.9 1.6 4.4 0 2.1-1.9 3-4.2 3s-4.2-.9-4.2-3c0-1.5.7-3 1.6-4.4Z" />
  </svg>
);

const PLATFORMS = [
  {
    key: "windows",
    label: "Windows",
    icon: <WindowsFilled />,
    shell: "PowerShell",
    command: `irm ${RAW}/install.ps1 | iex`,
  },
  {
    key: "mac",
    label: "macOS",
    icon: <AppleFilled />,
    shell: "Terminal",
    command: `curl -fsSL ${RAW}/install.sh | sh`,
  },
  {
    key: "linux",
    label: "Linux",
    icon: <LinuxIcon />,
    shell: "Terminal",
    command: `curl -fsSL ${RAW}/install.sh | sh`,
  },
];

const CopyLine = ({ command }: { command: string }) => {
  const [copied, setCopied] = useState(false),
    copy = () =>
      navigator.clipboard
        .writeText(command)
        .then(() => (setCopied(true), setTimeout(() => setCopied(false), 1500)));

  return (
    <div className="install-command">
      <code>{command}</code>
      <button type="button" onClick={copy} aria-label="Copy install command">
        {copied ? <CheckOutlined /> : <CopyOutlined />}
      </button>
    </div>
  );
};

export const Install = () => {
  const [open, setOpen] = useState<string | null>(null),
    selected = PLATFORMS.find(({ key }) => key === open);

  return (
    <section className="install" id="install">
      <span className="install-label">Install</span>
      {selected && (
        <button type="button" className="install-back" aria-label="Back" onClick={() => setOpen(null)}>
          <RollbackOutlined />
        </button>
      )}
      <div className="panel install-frame">
        {selected ? (
          <CopyLine command={selected.command} />
        ) : (
          <div className="install-platforms">
            {PLATFORMS.map((platform) => (
              <button
                key={platform.key}
                type="button"
                className={`install-platform ${INSTALL_ENABLED ? "" : "coming-soon"}`}
                aria-label={platform.label}
                aria-disabled={!INSTALL_ENABLED}
                title={INSTALL_ENABLED ? platform.label : `${platform.label}: coming soon`}
                onClick={() => INSTALL_ENABLED && setOpen(platform.key)}
              >
                {platform.icon}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
