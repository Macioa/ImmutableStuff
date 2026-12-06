/**
 * Account modal panel: sets up or removes an authenticator app (TOTP) as a second factor.
 *
 * @module components/auth/account/AuthenticatorPanel
 * @example
 * ```tsx
 * import { AuthenticatorPanel } from "@components/auth/account/AuthenticatorPanel";
 * <AuthenticatorPanel />;
 * ```
 */
import React, { useState } from "react";
import { Button, Input, Popconfirm, QRCode, Space, Tag, Typography, message } from "antd";
import { disableTotp, enableTotp, newTotpSecret } from "../../../requests/Account";
import { PanelHeader, attempt, type PanelProps } from "./panel";

type Pending = { secret: string; uri: string };

export const AuthenticatorPanel: React.FC<PanelProps> = ({ security, setSecurity }) => {
  const [pending, setPending] = useState<Pending | null>(null),
    [code, setCode] = useState(""),
    start = () => attempt(newTotpSecret()).then(setPending),
    verify = () =>
      pending &&
      attempt(enableTotp(pending.secret, code)).then((next) => {
        setSecurity(next);
        setPending(null);
        setCode("");
        message.success("Authenticator app added");
      });

  if (security?.totp_enabled)
    return (
      <>
        <PanelHeader title="Authenticator app">
          <Tag color="green">On</Tag> Codes from your app complete password sign-in.
        </PanelHeader>
        <Popconfirm
          title="Remove the authenticator app?"
          description="If it is your only method, two-factor is turned off."
          onConfirm={() => attempt(disableTotp()).then(setSecurity)}
        >
          <Button danger>Remove authenticator app</Button>
        </Popconfirm>
      </>
    );

  return (
    <>
      <PanelHeader title="Authenticator app">
        Scan the code with your authenticator app, then enter the six digit code it shows.
      </PanelHeader>
      {pending ? (
        <Space direction="vertical" size="middle">
          <QRCode value={pending.uri} bgColor="#fff" color="#000" />
          <Typography.Text
            copyable={{ text: pending.secret }}
            type="secondary"
            data-testid="totp-secret"
          >
            Can't scan? Enter this key: <code>{pending.secret}</code>
          </Typography.Text>
          <Space.Compact>
            <Input
              placeholder="123456"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.trim())}
              onPressEnter={verify}
            />
            <Button type="primary" onClick={verify} disabled={code.length !== 6}>
              Verify
            </Button>
          </Space.Compact>
        </Space>
      ) : (
        <Button type="primary" onClick={start}>
          Set up authenticator app
        </Button>
      )}
    </>
  );
};
