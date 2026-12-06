/**
 * The signed-in user's account modal: a menu of panels for the overview, email, password,
 * two-factor, passkeys, recovery codes, sessions, connected accounts and invitations.
 *
 * @module components/auth/account/AccountModal
 * @example
 * ```tsx
 * import { AccountModal } from "@components/auth/account/AccountModal";
 * <AccountModal visible={open} onCancel={() => setOpen(false)} />;
 * ```
 */
import React, { useEffect, useState } from "react";
import { ConfigProvider, Menu, Modal, message, type MenuProps } from "antd";
import {
  ApiOutlined,
  MailOutlined,
  SafetyOutlined,
  UserAddOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useSelector } from "react-redux";
import { selectUserdata } from "../../../state/User";
import { getSecurity, type Security } from "../../../requests/Account";
import { authTheme } from "../AuthModal";
import { OverviewPanel } from "./OverviewPanel";
import { EmailPanel } from "./EmailPanel";
import { ConnectedAccountsPanel } from "./ConnectedAccountsPanel";
import { PasswordPanel } from "./PasswordPanel";
import { TwoFactorPanel } from "./TwoFactorPanel";
import { AuthenticatorPanel } from "./AuthenticatorPanel";
import { EmailCodesPanel } from "./EmailCodesPanel";
import { PasskeysPanel } from "./PasskeysPanel";
import { RecoveryCodesPanel } from "./RecoveryCodesPanel";
import { SessionsPanel } from "./SessionsPanel";
import { InvitationsPanel } from "./InvitationsPanel";
import type { PanelProps } from "./panel";
import "./account.css";

type Section =
  | "overview"
  | "email"
  | "connected-accounts"
  | "password"
  | "two-factor"
  | "authenticator"
  | "email-codes"
  | "passkeys"
  | "recovery-codes"
  | "sessions"
  | "invitations";

// Groups expand in the left navigation; each leaf key opens one panel.
const navigation: MenuProps["items"] = [
  { key: "overview", icon: <UserOutlined />, label: "Overview" },
  { key: "email", icon: <MailOutlined />, label: "Email" },
  {
    key: "connected-accounts",
    icon: <ApiOutlined />,
    label: "Connected accounts",
  },
  {
    key: "security",
    icon: <SafetyOutlined />,
    label: "Security",
    children: [
      { key: "password", label: "Password" },
      { key: "two-factor", label: "Two-factor" },
      { key: "authenticator", label: "Authenticator app" },
      { key: "email-codes", label: "Email codes" },
      { key: "passkeys", label: "Passkeys" },
      { key: "recovery-codes", label: "Recovery codes" },
      { key: "sessions", label: "Sessions" },
    ],
  },
  {
    key: "people",
    icon: <UserAddOutlined />,
    label: "Invitations",
    children: [{ key: "invitations", label: "Manage invitations" }],
  },
];

const panels: Record<Section, React.FC<PanelProps>> = {
  overview: OverviewPanel,
  email: EmailPanel,
  "connected-accounts": ConnectedAccountsPanel,
  password: PasswordPanel,
  "two-factor": TwoFactorPanel,
  authenticator: AuthenticatorPanel,
  "email-codes": EmailCodesPanel,
  passkeys: PasskeysPanel,
  "recovery-codes": RecoveryCodesPanel,
  sessions: SessionsPanel,
  invitations: InvitationsPanel,
};

interface AccountModalProps {
  visible: boolean;
  onCancel: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ visible, onCancel }) => {
  const userdata = useSelector(selectUserdata),
    [section, setSection] = useState<Section>("overview"),
    [security, setSecurity] = useState<Security | null>(null),
    refresh = () =>
      getSecurity()
        .then(setSecurity)
        .catch((e) => message.error(e.message)),
    Panel = panels[section];

  useEffect(() => {
    if (visible) refresh();
  }, [visible]);

  return (
    <ConfigProvider theme={authTheme}>
      <Modal
        title={<span className="auth-modal-title">Account</span>}
        open={visible}
        onCancel={onCancel}
        footer={null}
        width={880}
        centered
        rootClassName="auth-modal account-modal"
        destroyOnHidden
      >
        <div className="account-layout">
          <Menu
            className="account-nav"
            mode="inline"
            items={navigation}
            selectedKeys={[section]}
            defaultOpenKeys={["security"]}
            onClick={({ key }) => setSection(key as Section)}
          />
          <section className="account-panel" data-testid={`account-panel-${section}`}>
            <Panel
              email={userdata?.email || ""}
              security={security}
              setSecurity={setSecurity}
              refresh={refresh}
              go={(key) => setSection(key as Section)}
            />
          </section>
        </div>
      </Modal>
    </ConfigProvider>
  );
};
