/**
 * Shows a new batch of recovery codes once, with copy and download.
 *
 * @module components/auth/RecoveryCodes
 * @example
 * ```tsx
 * import { showRecoveryCodes, RecoveryCodeList } from "./RecoveryCodes";
 * showRecoveryCodes(codes);
 * <RecoveryCodeList codes={codes} />;
 * ```
 */
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Button, Space, Typography, message } from "antd";
import { CopyOutlined, DownloadOutlined } from "@ant-design/icons";
import { AuthModal } from "./AuthModal";

const download = (codes: string[]) => {
  const url = URL.createObjectURL(new Blob([codes.join("\n") + "\n"], { type: "text/plain" })),
    link = Object.assign(document.createElement("a"), {
      href: url,
      download: "recovery-codes.txt",
    });
  link.click();
  URL.revokeObjectURL(url);
};

const copy = (codes: string[]) =>
  navigator.clipboard
    .writeText(codes.join("\n"))
    .then(() => message.success("Recovery codes copied"));

// Codes in a two-column grid of tiles, with copy and download
export const RecoveryCodeList = ({ codes }: { codes: string[] }) => (
  <div className="recovery-codes">
    <ol className="recovery-codes-grid" data-testid="recovery-codes">
      {codes.map((code) => (
        <li
          key={code}
          title="Click to copy this code"
          onClick={() =>
            navigator.clipboard.writeText(code).then(() => message.success("Code copied"))
          }
        >
          {code}
        </li>
      ))}
    </ol>
    <Space wrap>
      <Button icon={<CopyOutlined />} onClick={() => copy(codes)}>
        Copy
      </Button>
      <Button icon={<DownloadOutlined />} onClick={() => download(codes)}>
        Download
      </Button>
    </Space>
  </div>
);

const RecoveryCodesModal = ({ codes, onClose }: { codes: string[]; onClose: () => void }) => {
  const [open, setOpen] = useState(true),
    close = () => {
      setOpen(false);
      onClose();
    };

  return (
    <AuthModal title="Recovery codes" visible={open} onCancel={close}>
      <Typography.Paragraph type="secondary">
        Each code signs you in once if you lose your passkeys or password. They won't be shown
        again; you can make new ones under Account → Security → Recovery codes.
      </Typography.Paragraph>
      <RecoveryCodeList codes={codes} />
      <Button type="primary" block onClick={close} className="recovery-codes-done">
        I've saved them
      </Button>
    </AuthModal>
  );
};

// Codes are only ever shown once, right after they are issued. Rendered in its own root
// so callers can show it from a request callback, with the same theme as the auth modals.
export const showRecoveryCodes = (codes?: string[]) => {
  if (!codes?.length) return;
  const host = document.body.appendChild(document.createElement("div")),
    root = createRoot(host),
    // Unmount after the close animation
    onClose = () =>
      setTimeout(() => {
        root.unmount();
        host.remove();
      }, 300);
  root.render(<RecoveryCodesModal codes={codes} onClose={onClose} />);
};
