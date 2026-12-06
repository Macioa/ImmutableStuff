/**
 * Account modal panel: changes the user's email, with a code sent to the new address when
 * verification is required.
 *
 * @module components/auth/account/EmailPanel
 * @example
 * ```tsx
 * import { EmailPanel } from "@components/auth/account/EmailPanel";
 * <EmailPanel />;
 * ```
 */
import React, { useState } from "react";
import { Button, Form, Input, Space, message } from "antd";
import { MailOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import type { Dispatch } from "redux";
import { requestCurrentUser } from "../../../requests/User";
import { confirmEmailChange, requestEmailChange } from "../../../requests/Account";
import { PanelHeader, attempt, type PanelProps } from "./panel";

// Every account has an email. With require_2fa on the server, a new one is verified first.
export const EmailPanel: React.FC<PanelProps> = ({ email, security }) => {
  const dispatch = useDispatch<Dispatch>(),
    [form] = Form.useForm(),
    [pending, setPending] = useState<string | null>(null),
    [code, setCode] = useState(""),
    changed = (next: string) => {
      message.success(`Your email is now ${next}`);
      setPending(null);
      setCode("");
      form.resetFields();
      return requestCurrentUser(dispatch);
    },
    request = ({ email: next }: { email: string }) =>
      attempt(requestEmailChange(next)).then((res): unknown => {
        if (res.status !== "verify") return changed(res.email);
        setPending(res.email);
        return message.success(`Code sent to ${res.email}`);
      }),
    confirm = () =>
      pending && attempt(confirmEmailChange(pending, code)).then((res) => changed(res.email));

  return (
    <>
      <PanelHeader title="Email">
        Your account email is <strong>{email}</strong>. It is where sign-in codes and password
        resets go.
        {security?.required_by_server && " A new email is verified with a code before it is saved."}
      </PanelHeader>
      {pending ? (
        <Space direction="vertical">
          <span>Enter the code we sent to {pending}.</span>
          <Space.Compact>
            <Input
              placeholder="123456"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.trim())}
              onPressEnter={confirm}
              data-testid="email-change-code"
            />
            <Button type="primary" onClick={confirm} disabled={code.length !== 6}>
              Verify and save
            </Button>
          </Space.Compact>
          <Button type="link" onClick={() => setPending(null)}>
            Use a different email
          </Button>
        </Space>
      ) : (
        <Form form={form} layout="vertical" onFinish={request}>
          <Form.Item
            name="email"
            label="New email"
            rules={[
              { required: true, message: "Enter an email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="you@example.com" />
          </Form.Item>
          <Button type="primary" htmlType="submit">
            {security?.required_by_server ? "Send code" : "Change email"}
          </Button>
        </Form>
      )}
    </>
  );
};
