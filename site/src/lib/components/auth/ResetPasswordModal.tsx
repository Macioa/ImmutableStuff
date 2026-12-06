/**
 * Modal opened from the password reset link (?reset=<token>): sets the new password and signs in.
 *
 * @module components/auth/ResetPasswordModal
 * @example
 * ```tsx
 * import { ResetPasswordModal } from "@components/auth/ResetPasswordModal";
 * <ResetPasswordModal />;
 * ```
 */
import React from "react";
import { Button, Form, Input, message } from "antd";
import { LockOutlined } from "@ant-design/icons";
import { resetPassword } from "../../requests/Account";
import { AuthModal } from "./AuthModal";

interface ResetPasswordModalProps {
  token: string | null;
  onDone: () => void;
  onCancel: () => void;
}

// Opened by the ?reset=<token> link in the reset email.
export const ResetPasswordModal: React.FC<ResetPasswordModalProps> = ({
  token,
  onDone,
  onCancel,
}) => {
  const save = ({
    password,
    password_confirmation,
  }: {
    password: string;
    password_confirmation: string;
  }) =>
    token &&
    resetPassword(token, password, password_confirmation)
      .then(() => {
        message.success("Password reset. Sign in with your new password.");
        onDone();
      })
      .catch((e) =>
        message.error(e.message === "invalid_token" ? "This reset link has expired" : e.message),
      );

  return (
    <AuthModal title="Choose a new password" visible={!!token} onCancel={onCancel}>
      <Form layout="vertical" onFinish={save} autoComplete="off">
        <Form.Item
          name="password"
          rules={[{ required: true }, { min: 12, message: "At least 12 characters" }]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="New password" size="large" />
        </Form.Item>
        <Form.Item
          name="password_confirmation"
          dependencies={["password"]}
          rules={[
            { required: true, message: "Please confirm your password!" },
            ({ getFieldValue }) => ({
              validator: (_, value) =>
                !value || value === getFieldValue("password")
                  ? Promise.resolve()
                  : Promise.reject(new Error("Passwords do not match!")),
            }),
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Confirm new password"
            size="large"
          />
        </Form.Item>
        <Button type="primary" htmlType="submit" block size="large">
          Reset password
        </Button>
      </Form>
    </AuthModal>
  );
};
