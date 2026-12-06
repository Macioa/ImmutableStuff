/**
 * Account modal panel: changes or sets the user's password.
 *
 * @module components/auth/account/PasswordPanel
 * @example
 * ```tsx
 * import { PasswordPanel } from "@components/auth/account/PasswordPanel";
 * <PasswordPanel />;
 * ```
 */
import React from "react";
import { Button, Divider, Form, Input, message } from "antd";
import { changePassword, requestPasswordReset } from "../../../requests/Account";
import { PanelHeader, attempt, type PanelProps } from "./panel";

type PasswordForm = { current_password?: string; password: string; password_confirmation: string };

// Passkey-only accounts have no password yet, so they set one without the current password.
export const PasswordPanel: React.FC<PanelProps> = ({ email, security, refresh }) => {
  const [form] = Form.useForm<PasswordForm>(),
    hasPassword = !!security?.has_password,
    save = (values: PasswordForm) =>
      attempt(changePassword(values)).then(() => {
        message.success(hasPassword ? "Password changed" : "Password set");
        form.resetFields();
        return refresh();
      }),
    sendReset = () =>
      attempt(requestPasswordReset(email)).then(() =>
        message.success(`Reset link sent to ${email}`),
      );

  return (
    <>
      <PanelHeader title={hasPassword ? "Change password" : "Set a password"}>
        {hasPassword
          ? "Changing your password keeps you signed in here."
          : "You sign in with passkeys. A password adds another way in."}
      </PanelHeader>
      <Form form={form} layout="vertical" onFinish={save} autoComplete="off">
        {hasPassword && (
          <Form.Item name="current_password" label="Current password" rules={[{ required: true }]}>
            <Input.Password autoComplete="current-password" />
          </Form.Item>
        )}
        <Form.Item name="password" label="New password" rules={[{ required: true }, { min: 12 }]}>
          <Input.Password autoComplete="new-password" />
        </Form.Item>
        <Form.Item
          name="password_confirmation"
          label="Confirm new password"
          dependencies={["password"]}
          rules={[
            { required: true },
            ({ getFieldValue }) => ({
              validator: (_, value) =>
                !value || value === getFieldValue("password")
                  ? Promise.resolve()
                  : Promise.reject(new Error("Passwords do not match")),
            }),
          ]}
        >
          <Input.Password autoComplete="new-password" />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          {hasPassword ? "Change password" : "Set password"}
        </Button>
      </Form>
      <Divider />
      <PanelHeader title="Reset by email">
        Forgot your current password? We'll email you a reset link.
      </PanelHeader>
      <Button onClick={sendReset}>Email me a reset link</Button>
    </>
  );
};
