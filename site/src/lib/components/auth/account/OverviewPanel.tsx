/**
 * Account modal panel: the user's email and when the account was created.
 *
 * @module components/auth/account/OverviewPanel
 * @example
 * ```tsx
 * import { OverviewPanel } from "@components/auth/account/OverviewPanel";
 * <OverviewPanel />;
 * ```
 */
import React from "react";
import { Descriptions, Tag } from "antd";
import { PanelHeader, type PanelProps } from "./panel";

const methodNames = { totp: "Authenticator app", email: "Email codes" };

export const OverviewPanel: React.FC<PanelProps> = ({ email, security, go }) => (
  <>
    <PanelHeader title="Overview" />
    <Descriptions column={1} bordered size="small">
      <Descriptions.Item label="Email">
        <a onClick={() => go("email")}>{email}</a>
      </Descriptions.Item>
      <Descriptions.Item label="Password">
        <a onClick={() => go("password")}>{security?.has_password ? "Set" : "Not set"}</a>
      </Descriptions.Item>
      <Descriptions.Item label="Two-factor">
        <a onClick={() => go("two-factor")}>
          {security?.two_factor_enabled ? <Tag color="green">Required</Tag> : <Tag>Off</Tag>}
        </a>
        {security?.methods.map((method) => (
          <Tag key={method}>{methodNames[method]}</Tag>
        ))}
      </Descriptions.Item>
      <Descriptions.Item label="Recovery codes">
        <a onClick={() => go("recovery-codes")}>{security?.recovery_codes_remaining ?? "–"} left</a>
      </Descriptions.Item>
    </Descriptions>
  </>
);
