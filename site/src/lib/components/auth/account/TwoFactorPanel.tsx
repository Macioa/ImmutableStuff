/**
 * Account modal panel: requires a second factor at sign-in and shows the methods set up.
 *
 * @module components/auth/account/TwoFactorPanel
 * @example
 * ```tsx
 * import { TwoFactorPanel } from "@components/auth/account/TwoFactorPanel";
 * <TwoFactorPanel />;
 * ```
 */
import React from "react";
import { Alert, Button, List, Switch, Tag, Typography } from "antd";
import { setTwoFactorRequired } from "../../../requests/Account";
import { PanelHeader, attempt, type PanelProps } from "./panel";

const methods = [
  {
    key: "authenticator",
    title: "Authenticator app",
    description: "Six digit codes from an app such as 1Password, Authy or Google Authenticator.",
    enabled: (s: PanelProps["security"]) => !!s?.totp_enabled,
  },
  {
    key: "email-codes",
    title: "Email codes",
    description: "A code sent to your email each time you sign in with a password.",
    enabled: (s: PanelProps["security"]) => !!s?.email_otp_enabled,
    available: (s: PanelProps["security"]) => s?.email_available !== false,
  },
];

export const TwoFactorPanel: React.FC<PanelProps> = ({ security, setSecurity, go }) => {
  const noMethods = !security?.methods.length,
    locked = !!security?.required_by_server;

  return (
    <>
      <PanelHeader title="Two-factor authentication">
        When required, signing in with a password also asks for a code. Passkeys and recovery codes
        already count as a second factor.
      </PanelHeader>
      <div className="account-toggle">
        <Switch
          checked={!!security?.two_factor_enabled}
          disabled={noMethods || locked}
          onChange={(enabled) => attempt(setTwoFactorRequired(enabled)).then(setSecurity)}
          data-testid="two-factor-toggle"
        />
        <Typography.Text strong>Require a second factor at password sign-in</Typography.Text>
      </div>
      {locked && (
        <Alert
          type="info"
          showIcon
          message="This server requires a second factor for every account. Email codes are on; you can use an authenticator app instead."
        />
      )}
      {noMethods && !locked && (
        <Alert type="info" showIcon message="Set up a method below before turning this on." />
      )}
      <List
        header="Methods"
        dataSource={methods.filter((method) => method.available?.(security) ?? true)}
        renderItem={(method) => (
          <List.Item
            actions={[
              <Button size="small" onClick={() => go(method.key)}>
                {method.enabled(security) ? "Manage" : "Set up"}
              </Button>,
            ]}
          >
            <List.Item.Meta
              title={
                <>
                  {method.title}{" "}
                  {method.enabled(security) ? <Tag color="green">On</Tag> : <Tag>Off</Tag>}
                </>
              }
              description={method.description}
            />
          </List.Item>
        )}
      />
    </>
  );
};
