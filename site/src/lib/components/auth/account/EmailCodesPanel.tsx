/**
 * Account modal panel: turns sign-in codes sent by email on or off as a second factor.
 *
 * @module components/auth/account/EmailCodesPanel
 * @example
 * ```tsx
 * import { EmailCodesPanel } from "@components/auth/account/EmailCodesPanel";
 * <EmailCodesPanel />;
 * ```
 */
import React, { useState } from "react";
import { Button, Input, Popconfirm, Space, Tag, message } from "antd";
import { disableEmailCodes, enableEmailCodes, sendEmailSetupCode } from "../../../requests/Account";
import { PanelHeader, attempt, type PanelProps } from "./panel";

export const EmailCodesPanel: React.FC<PanelProps> = ({ email, security, setSecurity }) => {
  const [sent, setSent] = useState(false),
    [code, setCode] = useState(""),
    send = () =>
      attempt(sendEmailSetupCode()).then(() => {
        setSent(true);
        message.success(`Code sent to ${email}`);
      }),
    verify = () =>
      attempt(enableEmailCodes(code)).then((next) => {
        setSecurity(next);
        setSent(false);
        setCode("");
        message.success("Email codes turned on");
      });

  // require_2fa on the server: email codes are on for every account and cannot be turned off
  if (security?.required_by_server)
    return (
      <PanelHeader title="Email codes">
        <Tag color="green">On</Tag> Required by this server for every account. A code is sent to{" "}
        {email} when you sign in with a password; you can use an authenticator app instead.
      </PanelHeader>
    );

  if (security?.email_otp_enabled)
    return (
      <>
        <PanelHeader title="Email codes">
          <Tag color="green">On</Tag> A code is sent to {email} when you sign in with a password.
        </PanelHeader>
        <Popconfirm
          title="Turn off email codes?"
          description="If it is your only method, two-factor is turned off."
          onConfirm={() => attempt(disableEmailCodes()).then(setSecurity)}
        >
          <Button danger>Turn off email codes</Button>
        </Popconfirm>
      </>
    );

  return (
    <>
      <PanelHeader title="Email codes">
        We'll send a code to {email} to confirm it reaches you.
      </PanelHeader>
      <Space direction="vertical">
        <Button type={sent ? "default" : "primary"} onClick={send}>
          {sent ? "Send another code" : "Send code"}
        </Button>
        {sent && (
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
              Turn on
            </Button>
          </Space.Compact>
        )}
      </Space>
    </>
  );
};
