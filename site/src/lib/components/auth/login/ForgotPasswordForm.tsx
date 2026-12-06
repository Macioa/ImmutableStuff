/**
 * Sign-in modal view that emails a password reset link.
 *
 * @module components/auth/login/ForgotPasswordForm
 * @example
 * ```tsx
 * import { ForgotPasswordForm } from "./login/ForgotPasswordForm";
 * <ForgotPasswordForm onBack={back} />;
 * ```
 */
import React, { useState } from "react";
import { Alert, Button, Form, Input } from "antd";
import { MailOutlined } from "@ant-design/icons";
import { requestPasswordReset } from "../../../requests/Account";

// The server answers the same for unknown emails, so the UI always confirms.
export const ForgotPasswordForm: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [sentTo, setSentTo] = useState(""),
    send = ({ email }: { email: string }) =>
      requestPasswordReset(email).finally(() => setSentTo(email));

  return sentTo ? (
    <>
      <Alert
        type="success"
        showIcon
        message="Check your email"
        description={`If ${sentTo} has an account, a reset link is on its way.`}
      />
      <Button type="link" block onClick={onBack}>
        Back to sign in
      </Button>
    </>
  ) : (
    <Form layout="vertical" onFinish={send} autoComplete="off">
      <Form.Item
        name="email"
        rules={[
          { required: true, message: "Please input your email!" },
          { type: "email", message: "Please enter a valid email!" },
        ]}
      >
        <Input prefix={<MailOutlined />} placeholder="Email" size="large" />
      </Form.Item>
      <Button type="primary" htmlType="submit" block size="large">
        Email me a reset link
      </Button>
      <Button type="link" block onClick={onBack}>
        Back to sign in
      </Button>
    </Form>
  );
};
