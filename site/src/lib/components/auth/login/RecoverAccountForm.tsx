/**
 * Sign-in modal view that signs in with a recovery code when no passkey or second factor is at hand.
 *
 * @module components/auth/login/RecoverAccountForm
 * @example
 * ```tsx
 * import { RecoverAccountForm } from "./login/RecoverAccountForm";
 * <RecoverAccountForm onSignedIn={finish} onBack={back} />;
 * ```
 */
import React from "react";
import { Button, Divider, Form, Input, Typography, message } from "antd";
import { KeyOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import type { Dispatch } from "redux";
import { recoverWithCode } from "../../../requests/Passkeys";
import { showRecoveryCodes } from "../RecoveryCodes";

interface RecoverAccountFormProps {
  onSignedIn: () => void;
  onForgotPassword: () => void;
  onBack: () => void;
}

// Lost every passkey and password: a recovery code signs in once, then set things up again in Account.
export const RecoverAccountForm: React.FC<RecoverAccountFormProps> = ({
  onSignedIn,
  onForgotPassword,
  onBack,
}) => {
  const dispatch = useDispatch<Dispatch>(),
    // Codes are lower case letters and digits; take the first if a whole list was pasted
    normalize = (text: string) =>
      (text.trim().split(/\s+/)[0] || "").replace(/-/g, "").toLowerCase(),
    recover = ({ code }: { code: string }) =>
      recoverWithCode(normalize(code), dispatch)
        .then((res) => {
          showRecoveryCodes(res.recovery_codes);
          message.success("Signed in. Add a new passkey or password under Account → Security.");
          onSignedIn();
        })
        .catch((e) =>
          message.error(e.message === "invalid_code" ? "That code is not valid" : e.message),
        );

  return (
    <>
      <Typography.Paragraph>
        Enter one of the recovery codes you saved when you registered.
      </Typography.Paragraph>
      <Form layout="vertical" onFinish={recover} autoComplete="off">
        <Form.Item name="code" rules={[{ required: true, message: "Enter a recovery code" }]}>
          <Input
            prefix={<KeyOutlined />}
            placeholder="e.g. 2do4ksa4vebtqmw5"
            size="large"
            className="recovery-code-input"
            spellCheck={false}
          />
        </Form.Item>
        <Button type="primary" htmlType="submit" block size="large">
          Use code
        </Button>
      </Form>
      <Divider plain>No recovery codes?</Divider>
      <Button block onClick={onForgotPassword}>
        Reset password by email
      </Button>
      <Button type="link" block onClick={onBack}>
        Back to sign in
      </Button>
    </>
  );
};
