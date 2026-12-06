/**
 * Shared pieces of the account panels: the panel header and attempt, which runs a request and
 * shows its error.
 *
 * @module components/auth/account/panel
 * @example
 * ```tsx
 * import { PanelHeader, attempt } from "./panel";
 * <PanelHeader title="Email">Change your email.</PanelHeader>;
 * const saved = await attempt(changePassword(form));
 * ```
 */
import React from "react";
import { Typography, message } from "antd";
import type { Security } from "../../../requests/Account";

// Every account panel shares the security status loaded by the modal.
export type PanelProps = {
  email: string;
  security: Security | null;
  setSecurity: (security: Security) => void;
  refresh: () => Promise<unknown>;
  go: (section: string) => void;
};

export const PanelHeader: React.FC<{ title: string; children?: React.ReactNode }> = ({
  title,
  children,
}) => (
  <header className="account-panel-header">
    <Typography.Title level={4}>{title}</Typography.Title>
    {children && <Typography.Paragraph type="secondary">{children}</Typography.Paragraph>}
  </header>
);

// Runs a request, reports failures, and passes the result through.
export const attempt = <T,>(request: Promise<T>) =>
  request.catch((e: Error) => {
    message.error(e.message);
    throw e;
  });
