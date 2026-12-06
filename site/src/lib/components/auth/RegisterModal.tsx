/**
 * Registration modal: creates an account with a passkey or a password, or through OAuth.
 *
 * @module components/auth/RegisterModal
 * @example
 * ```tsx
 * import { RegisterModal } from "@components/auth/RegisterModal";
 * <RegisterModal visible={open} onCancel={() => setOpen(false)} />;
 * ```
 */
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { Dispatch } from "redux";
import { Form, Input, Button, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import "antd/dist/reset.css";
import { registerUser, initiateOAuth } from "../../requests/User";
import { requestCurrentUser } from "../../requests/User";
import { registerPasskey, authorizeSetup } from "../../requests/Passkeys";
import { showRecoveryCodes } from "./RecoveryCodes";
import { selectUserdata } from "../../state/User";
import { OAuthButtons } from "./OAuthButtons";
import { AuthModal } from "./AuthModal";
import { TwoFactorForm } from "./login/TwoFactorForm";
import type { TwoFactorChallenge } from "../../requests/Account";

interface RegisterModalProps {
  visible: boolean;
  onCancel: () => void;
}

// Field errors go on the form; anything else becomes one message
const fieldsOf = (errors: Record<string, string | string[]>) =>
  Object.keys(errors).map((field) => ({
    name: field,
    errors: Array.isArray(errors[field]) ? errors[field] : [errors[field]],
  }));

const statusMessage = (error: any) => {
  switch (error?.status) {
    case 422:
      return "Validation failed. Please check your input.";
    case 500:
      return "Server error. Please try again later.";
    default:
      return error?.message || "Registration failed. Please try again.";
  }
};

const showRegisterError = (error: any, form: ReturnType<typeof Form.useForm>[0]) => {
  const data = error?.data,
    fields = data?.errors ? fieldsOf(data.errors) : [];
  switch (true) {
    case !!data && typeof data === "string":
      return void message.error(data);
    case fields.length > 0:
      form.setFields(fields);
      return void (fields[0].errors[0] && message.error(fields[0].errors[0]));
    case !!data?.errors:
      return void message.error("Registration failed. Please check your input.");
    case !!(data?.error || data?.message):
      return void message.error(data.error || data.message);
    default:
      return void message.error(statusMessage(error));
  }
};

export const RegisterModal: React.FC<RegisterModalProps> = ({ visible, onCancel }) => {
  const dispatch = useDispatch<Dispatch>(),
    [form] = Form.useForm(),
    [loading, setLoading] = useState(false),
    // require_2fa: the new account's email is verified before it is signed in
    [pending, setPending] = useState<TwoFactorChallenge | null>(null),
    userdata = useSelector(selectUserdata),
    // Passkey sign-up needs only the email field, no password.
    passkeySignup = (email: string) =>
      registerPasskey(email, dispatch, new URLSearchParams(window.location.search).get("invite")),
    // The first account on a fresh instance needs the operator's setup code.
    withSetupCode = (email: string) => (error: Error) => {
      const code =
        error.message === "setup_authorization_required" && window.prompt("Operator setup code");
      return code ? authorizeSetup(code).then(() => passkeySignup(email)) : Promise.reject(error);
    },
    handlePasskeyRegister = () =>
      form
        .validateFields(["email"])
        .then(({ email }) => passkeySignup(email).catch(withSetupCode(email)))
        .then((res) => {
          if (res.two_factor) return setPending(res.two_factor);
          showRecoveryCodes(res.recovery_codes);
          form.resetFields();
          message.success("Registration successful!");
          onCancel();
        })
        .catch((error) => error?.message && message.error(error.message)),
    handleEmailRegister = async (values: {
      email: string;
      password: string;
      password_confirmation?: string;
    }) => {
      setLoading(true);
      try {
        const res = await registerUser(
            { email: values.email, password: values.password },
            dispatch,
          ),
          challenge = (res as { two_factor?: TwoFactorChallenge }).two_factor;
        setLoading(false);
        if (challenge) return setPending(challenge);
        await requestCurrentUser(dispatch);
        form.resetFields();
        showRecoveryCodes((res as { recovery_codes?: string[] }).recovery_codes);
        message.success("Registration successful!");
        onCancel();
      } catch (error: any) {
        setLoading(false);
        console.error("Registration failed:", error);
        showRegisterError(error, form);
      }
    },
    handleOAuthLogin = (provider: string) =>
      initiateOAuth(provider, window.location.origin + window.location.pathname);

  // Close once a user is signed in, e.g. after OAuth completes in the popup
  useEffect(() => {
    if (visible && userdata?.id) onCancel();
  }, [visible, userdata?.id, onCancel]);

  return (
    <AuthModal
      title={pending ? "Verify your email" : "Register"}
      visible={visible}
      onCancel={onCancel}
    >
      {pending ? (
        <TwoFactorForm
          pending={pending}
          onSignedIn={() => {
            setPending(null);
            form.resetFields();
            message.success("Email verified. Welcome!");
            onCancel();
          }}
          onBack={() => setPending(null)}
        />
      ) : (
        <Form
          form={form}
          // DEMO ONLY: fields are locked to sample values
          initialValues={{ email: "demo@immutablestack.dev", password: "demo-password-123", password_confirmation: "demo-password-123" }}
          name="register"
          onFinish={handleEmailRegister}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input disabled prefix={<UserOutlined />} placeholder="Email" size="large" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: "Please input your password!" },
              { min: 6, message: "Password must be at least 6 characters!" },
            ]}
          >
            <Input.Password disabled prefix={<LockOutlined />} placeholder="Password" size="large" />
          </Form.Item>

          <Form.Item
            name="password_confirmation"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match!"));
                },
              }),
            ]}
          >
            <Input.Password disabled prefix={<LockOutlined />} placeholder="Confirm Password" size="large" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large" loading={loading}>
              Register
            </Button>
          </Form.Item>

          <Form.Item>
            <Button block size="large" onClick={handlePasskeyRegister}>
              Register with a passkey
            </Button>
          </Form.Item>
        </Form>
      )}

      {!pending && <OAuthButtons onSelect={handleOAuthLogin} showPrivacy />}
    </AuthModal>
  );
};
