/**
 * Finishes an OAuth sign-up whose provider gave no verified email: asks for one and confirms it
 * with a code.
 *
 * @module components/auth/OAuthSignupModal
 * @example
 * ```tsx
 * import { OAuthSignupModal } from "@components/auth/OAuthSignupModal";
 * <OAuthSignupModal signup={oauthSignup} onCancel={() => setOAuthSignup(null)} />;
 * ```
 */
import React, { useEffect, useState } from "react";
import { Button, Form, Input, Space, Typography, message } from "antd";
import { MailOutlined, SafetyOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import type { Dispatch } from "redux";
import { completeOAuthSignup, sendOAuthSignupCode } from "../../requests/Account";
import { AuthModal } from "./AuthModal";
import { showRecoveryCodes } from "./RecoveryCodes";

// What the OAuth popup hands over when the provider account is new
export type OAuthSignup = {
  pending: string;
  email: string | null;
  provider: string;
  verify: boolean;
};

interface OAuthSignupModalProps {
  signup: OAuthSignup | null;
  onCancel: () => void;
}

// A new OAuth sign-up chooses the account's email before the account is created. It can
// differ from the provider's. With require_2fa on the server, it is verified with a code.
export const OAuthSignupModal: React.FC<OAuthSignupModalProps> = ({ signup, onCancel }) => {
  const dispatch = useDispatch<Dispatch>(),
    [form] = Form.useForm(),
    [sentTo, setSentTo] = useState<string | null>(null),
    fail = (e: Error) => message.error(e.message),
    sendCode = (email: string) =>
      sendOAuthSignupCode(signup!.pending, email)
        .then(() => {
          setSentTo(email);
          message.success(`Code sent to ${email}`);
        })
        .catch(fail),
    create = ({ email, code }: { email: string; code?: string }) =>
      signup!.verify && sentTo !== email
        ? sendCode(email)
        : completeOAuthSignup(
            signup!.pending,
            email,
            code,
          )(dispatch)
            .then((res) => {
              message.success("Account created");
              onCancel();
              showRecoveryCodes(res.recovery_codes);
            })
            .catch(fail);

  useEffect(() => {
    form.setFieldsValue({ email: signup?.email || "", code: "" });
    setSentTo(null);
  }, [signup, form]);

  if (!signup) return null;

  return (
    <AuthModal title="Choose your email" visible onCancel={onCancel}>
      <Typography.Paragraph type="secondary">
        You're signing up with {signup.provider}. Choose the email for your account; it doesn't have
        to match your {signup.provider} email.
      </Typography.Paragraph>
      <Form form={form} onFinish={create} layout="vertical" requiredMark={false}>
        <Form.Item
          name="email"
          rules={[
            { required: true, message: "Enter an email" },
            { type: "email", message: "Enter a valid email" },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="Email" autoComplete="email" />
        </Form.Item>
        {signup.verify && sentTo && (
          <Form.Item
            name="code"
            extra={`Enter the code we sent to ${sentTo}.`}
            rules={[{ required: true, len: 6, message: "Enter the 6 digit code" }]}
          >
            <Input
              prefix={<SafetyOutlined />}
              placeholder="123456"
              inputMode="numeric"
              maxLength={6}
            />
          </Form.Item>
        )}
        <Space direction="vertical" style={{ width: "100%" }}>
          <Button type="primary" htmlType="submit" block>
            {signup.verify && !sentTo ? "Send code" : "Create account"}
          </Button>
        </Space>
      </Form>
    </AuthModal>
  );
};
