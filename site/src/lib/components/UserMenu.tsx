/**
 * The header's user menu: sign in and register when signed out; the account modal and sign out
 * when signed in.
 *
 * @module components/UserMenu
 * @example
 * ```tsx
 * import { UserMenu } from "@components/auth";
 * <UserMenu />;
 * ```
 */
import React, { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { Dispatch } from "redux";
import { pipe } from "mincurrypipe";
import { Avatar, ConfigProvider, Dropdown, message, type MenuProps } from "antd";
import { confirmAccount } from "../requests/Account";
import { OAuthSignupModal, type OAuthSignup } from "./auth/OAuthSignupModal";
import { selectUserdata, setUserdata, setToken } from "../state/User";
import { AUTH_URL, logoutUser, requestCurrentUser } from "../requests/User";
import { LoginModal, RegisterModal, AccountModal, ResetPasswordModal } from "./auth";
import { authTheme } from "./auth/AuthModal";
import "./styles.css";

// Gradient person glyph; the signed-in glow comes from .user-menu-avatar.signed-in
const NeonUserIcon: React.FC = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#61dafb" />
        <stop offset="50%" stopColor="#b300ff" />
        <stop offset="100%" stopColor="#ff4500" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="8" r="4" fill="url(#neonGradient)" stroke="#61dafb" strokeWidth="1.5" />
    <path
      d="M4 20c0-4 3.5-7 8-7s8 3 8 7"
      fill="url(#neonGradient)"
      stroke="#ff4500"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

interface UserMenuProps {
  style?: React.CSSProperties;
}

export const UserMenu: React.FC<UserMenuProps> = ({ style }) => {
  const dispatch = useDispatch<Dispatch>(),
    userdata = useSelector(selectUserdata),
    [loginModalVisible, setLoginModalVisible] = useState(false),
    [registerModalVisible, setRegisterModalVisible] = useState(false),
    [accountModalVisible, setAccountModalVisible] = useState(false),
    // A reset link from the password email carries ?reset=<token>.
    [resetToken, setResetToken] = useState<string | null>(() =>
      new URLSearchParams(window.location.search).get("reset"),
    ),
    closeReset = () => {
      setResetToken(null);
      window.history.replaceState({}, document.title, window.location.pathname);
    },
    // A new OAuth account picks its email before it is created (see OAuthSignupModal).
    [oauthSignup, setOAuthSignup] = useState<OAuthSignup | null>(null),
    isSignedIn = !!userdata,
    processOAuthSuccess = useCallback(
      (data: any) => {
        if (data.type === "oauth_success" && data.userData) {
          if (data.userData.data) {
            dispatch(setUserdata(data.userData.data));
          }
          if (data.userData.token) {
            dispatch(setToken(data.userData.token));
          }
          localStorage.removeItem("oauth_success");
        }
      },
      [dispatch],
    ),
    handleSignOut = () => {
      pipe(
        () => logoutUser(dispatch),
        () => setLoginModalVisible(false),
      )();
    },
    menuItems: MenuProps["items"] = [
      ...(isSignedIn && userdata?.email
        ? [
            {
              key: "user-email",
              label: userdata.email,
              disabled: true,
              style: { cursor: "default" },
            },
            {
              type: "divider" as const,
            },
          ]
        : []),
      ...(isSignedIn
        ? []
        : [
            {
              key: "sign-in",
              label: "Sign In",
              onClick: () => setLoginModalVisible(true),
            },
            {
              key: "register",
              label: "Register",
              onClick: () => setRegisterModalVisible(true),
            },
          ]),
      ...(isSignedIn
        ? [
            {
              key: "account",
              label: "Account",
              onClick: () => setAccountModalVisible(true),
            },
            {
              key: "sign-out",
              label: "Sign Out",
              onClick: handleSignOut,
            },
          ]
        : []),
    ],
    avatarState = isSignedIn ? "signed-in" : "signed-out";

  useEffect(() => {
    const authOrigin = new URL(AUTH_URL).origin,
      onMessage = (event: MessageEvent) => {
        if (event.origin !== authOrigin) return;
        if (event.data?.type === "oauth_signup") {
          setLoginModalVisible(false);
          setRegisterModalVisible(false);
          setOAuthSignup(event.data);
        }
      };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // A confirmation link from the welcome email carries ?confirm=<token>.
  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("confirm");
    if (!token) return;
    window.history.replaceState({}, document.title, window.location.pathname);
    confirmAccount(token)
      .then(() => message.success("Your account is confirmed"))
      .catch(() => message.error("That confirmation link is invalid or has expired"));
  }, []);

  // An invitation link opens registration straight away.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("invite")) setRegisterModalVisible(true);
  }, []);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search),
      hashParams = new URLSearchParams(window.location.hash.substring(1)),
      oauthSuccessParam = urlParams.get("oauth_success") || hashParams.get("oauth_success");

    if (oauthSuccessParam) {
      try {
        const data = JSON.parse(decodeURIComponent(oauthSuccessParam));
        processOAuthSuccess(data);
        window.history.replaceState({}, document.title, window.location.pathname);
      } catch {}
    }
  }, [processOAuthSuccess]);

  useEffect(() => {
    requestCurrentUser(dispatch).catch(() => {});
  }, [dispatch]);

  useEffect(() => {
    if (userdata) {
      return;
    }

    const ignore = () => {},
      stopWhenSignedIn = (userData?: { data?: unknown }) => {
        if (userData?.data) clearInterval(pollForSignIn);
      },
      pollForSignIn = setInterval(
        () => requestCurrentUser(dispatch).then(stopWhenSignedIn).catch(ignore),
        5000,
      ),
      timeoutId = setTimeout(() => {
        clearInterval(pollForSignIn);
      }, 30000);

    return () => {
      clearInterval(pollForSignIn);
      clearTimeout(timeoutId);
    };
  }, [dispatch, userdata]);

  useEffect(() => {
    let broadcastChannel: BroadcastChannel | null = null;
    try {
      broadcastChannel = new BroadcastChannel("oauth_success");
      broadcastChannel.onmessage = (event) => {
        if (event.data?.type === "oauth_success" && event.data.userData) {
          processOAuthSuccess(event.data);
        }
      };
    } catch {}

    return () => {
      if (broadcastChannel) {
        broadcastChannel.close();
      }
    };
  }, [processOAuthSuccess]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        event.data?.source === "react-devtools-bridge" ||
        event.data?.source === "react-devtools-content-script"
      ) {
        return;
      }

      const authOrigin = new URL(AUTH_URL).origin,
        uiOrigin = window.location.origin,
        isValidOrigin = event.origin === authOrigin || event.origin === uiOrigin,
        messageData = event.data,
        isValidMessage =
          messageData &&
          typeof messageData === "object" &&
          messageData.type === "oauth_success" &&
          messageData.userData;

      if (!isValidOrigin && !isValidMessage) {
        return;
      }

      if (isValidMessage) {
        localStorage.setItem("oauth_success", JSON.stringify(messageData));
        processOAuthSuccess(messageData);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [processOAuthSuccess]);

  // The OAuth popup stores its result; another window's write fires "storage" here
  useEffect(() => {
    if (userdata) return;
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "oauth_success" || !event.newValue) return;
      try {
        processOAuthSuccess(JSON.parse(event.newValue));
      } catch {
        return;
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [userdata, processOAuthSuccess]);

  return (
    <>
      <div className="user-menu" style={style}>
        <ConfigProvider theme={authTheme}>
          <Dropdown
            menu={{ items: menuItems }}
            trigger={["click"]}
            placement="bottomRight"
            rootClassName="user-menu-dropdown"
            getPopupContainer={(trigger) => trigger.parentElement || document.body}
          >
            <button
              type="button"
              className="user-menu-trigger"
              aria-label={isSignedIn ? "Account menu" : "Sign in or register"}
            >
              <Avatar
                icon={<NeonUserIcon />}
                className={`user-menu-avatar ${avatarState}`}
                size="large"
              />
            </button>
          </Dropdown>
        </ConfigProvider>
      </div>
      <LoginModal visible={loginModalVisible} onCancel={() => setLoginModalVisible(false)} />
      <AccountModal visible={accountModalVisible} onCancel={() => setAccountModalVisible(false)} />
      <OAuthSignupModal signup={oauthSignup} onCancel={() => setOAuthSignup(null)} />
      <ResetPasswordModal
        token={resetToken}
        onCancel={closeReset}
        onDone={() => {
          closeReset();
          setLoginModalVisible(true);
        }}
      />
      <RegisterModal
        visible={registerModalVisible}
        onCancel={() => setRegisterModalVisible(false)}
      />
    </>
  );
};
