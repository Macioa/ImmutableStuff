/**
 * Sign-in modal: passkey, password and OAuth sign-in, with views for a second factor, a
 * forgotten password and account recovery.
 *
 * @module components/auth/LoginModal
 * @example
 * ```tsx
 * import { LoginModal } from "@components/auth/LoginModal";
 * <LoginModal visible={open} onCancel={() => setOpen(false)} />;
 * ```
 */
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { Dispatch } from "redux";
import { Form, Input, Button, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import "antd/dist/reset.css";
import { initiateOAuth } from "../../requests/User";
import { requestCurrentUser } from "../../requests/User";
import { signInWithPasskey } from "../../requests/Passkeys";
import { passwordSignIn, type TwoFactorChallenge } from "../../requests/Account";
import { selectUserdata } from "../../state/User";
import type { User } from "../../state/User";
import { OAuthButtons } from "./OAuthButtons";
import { AuthModal } from "./AuthModal";
import { TwoFactorForm } from "./login/TwoFactorForm";
import { ForgotPasswordForm } from "./login/ForgotPasswordForm";
import { RecoverAccountForm } from "./login/RecoverAccountForm";

type View = "sign-in" | "two-factor" | "forgot-password" | "recover";

const titles: Record<View, string> = {
  "sign-in": "Sign In",
  "two-factor": "Two-factor verification",
  "forgot-password": "Reset password",
  recover: "Recover account",
};

interface LoginModalProps {
  visible: boolean;
  onCancel: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ visible, onCancel }) => {
  const dispatch = useDispatch<Dispatch>(),
    userdata = useSelector(selectUserdata),
    [form] = Form.useForm(),
    [loading, setLoading] = useState(false),
    [view, setView] = useState<View>("sign-in"),
    [pending, setPending] = useState<TwoFactorChallenge | null>(null),
    [userdataWhenModalOpened, setUserdataWhenModalOpened] = useState<User | null>(null),
    [oauthInProgress, setOauthInProgress] = useState(false),
    finish = () =>
      requestCurrentUser(dispatch)
        .catch(() => null)
        .then(() => {
          form.resetFields();
          onCancel();
        }),
    askForSecondFactor = (challenge: TwoFactorChallenge) => {
      setPending(challenge);
      setView("two-factor");
    },
    // Accounts that require two factors answer with a challenge instead of a token.
    handleEmailLogin = (values: { email: string; password: string }) => {
      setLoading(true);
      passwordSignIn(values, dispatch)
        .then(({ two_factor }) => (two_factor ? askForSecondFactor(two_factor) : finish()))
        .catch((error) =>
          message.error(
            error.message === "Invalid email or password" ? error.message : "Sign in failed",
          ),
        )
        .finally(() => setLoading(false));
    },
    handlePasskeyLogin = () =>
      signInWithPasskey(dispatch)
        .then((res) => (res?.two_factor ? askForSecondFactor(res.two_factor) : onCancel()))
        .catch((error) => message.error(error.message)),
    handleOAuthLogin = (provider: string) => {
      setOauthInProgress(true);
      initiateOAuth(provider, window.location.origin + window.location.pathname);
    },
    back = () => setView("sign-in"),
    body = () => {
      switch (view) {
        case "two-factor":
          return pending && <TwoFactorForm pending={pending} onSignedIn={finish} onBack={back} />;
        case "forgot-password":
          return <ForgotPasswordForm onBack={back} />;
        case "recover":
          return (
            <RecoverAccountForm
              onSignedIn={onCancel}
              onForgotPassword={() => setView("forgot-password")}
              onBack={back}
            />
          );
        default:
          return (
            <>
              <Form
                form={form}
                // DEMO ONLY: fields are locked to sample values
                initialValues={{ email: "demo@immutablestack.dev", password: "demo-password" }}
                name="login"
                onFinish={handleEmailLogin}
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
                  rules={[{ required: true, message: "Please input your password!" }]}
                >
                  <Input.Password disabled prefix={<LockOutlined />} placeholder="Password" size="large" />
                </Form.Item>

                <Form.Item>
                  <Button type="primary" htmlType="submit" block size="large" loading={loading}>
                    Sign In
                  </Button>
                </Form.Item>

                <Form.Item>
                  <Button block size="large" onClick={handlePasskeyLogin}>
                    Sign in with a passkey
                  </Button>
                </Form.Item>

                <div className="auth-links">
                  <a onClick={() => setView("forgot-password")}>Forgot password?</a>
                  <a onClick={() => setView("recover")}>Recover account</a>
                </div>
              </Form>

              <OAuthButtons onSelect={handleOAuthLogin} />
            </>
          );
      }
    };

  // Track userdata when modal opens to detect new logins; every opening starts at sign in.
  useEffect(() => {
    if (visible) {
      setUserdataWhenModalOpened(userdata);
    } else {
      setUserdataWhenModalOpened(null);
      setOauthInProgress(false);
      setView("sign-in");
      setPending(null);
    }
  }, [visible, userdata]);

  // Close modal when user is signed in (after OAuth completion)
  useEffect(() => {
    if (!visible || !userdata) return;

    const currentUserId = userdata.id,
      previousUserId = userdataWhenModalOpened?.id || null;

    if (currentUserId && currentUserId !== previousUserId) {
      setOauthInProgress(false);
      onCancel();
    } else if (oauthInProgress && userdata) {
      setOauthInProgress(false);
      onCancel();
    }
  }, [visible, userdata, userdataWhenModalOpened, oauthInProgress, onCancel]);

  return (
    <AuthModal title={titles[view]} visible={visible} onCancel={onCancel}>
      {body()}
    </AuthModal>
  );
};
