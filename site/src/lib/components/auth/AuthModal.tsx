/**
 * The themed modal every auth view opens in, and the antd theme it uses.
 *
 * @module components/auth/AuthModal
 * @example
 * ```tsx
 * import { AuthModal } from "./AuthModal";
 * <AuthModal title="Sign in" visible={open} onCancel={close}>...</AuthModal>;
 * ```
 */
import React from "react";
import { ConfigProvider, Modal, theme } from "antd";
import "./auth.css";

// Dark neon theme matching the user avatar: navy surfaces, cyan primary
export const authTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: "#61dafb",
    colorLink: "#61dafb",
    colorInfo: "#61dafb",
    colorBgElevated: "#1a1a2e",
    colorBgContainer: "#16213e",
    colorBorder: "rgba(97, 218, 251, 0.35)",
    borderRadius: 10,
  },
};

// Static message / notification toasts render outside any ConfigProvider; theme them too
ConfigProvider.config({
  holderRender: (children) => <ConfigProvider theme={authTheme}>{children}</ConfigProvider>,
});

interface AuthModalProps {
  title: string;
  visible: boolean;
  onCancel: () => void;
  children: React.ReactNode;
}

// Shared shell for the sign in and register panels
export const AuthModal: React.FC<AuthModalProps> = ({ title, visible, onCancel, children }) => (
  <ConfigProvider theme={authTheme}>
    <Modal
      title={<span className="auth-modal-title">{title}</span>}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={400}
      centered
      rootClassName="auth-modal"
    >
      {children}
    </Modal>
  </ConfigProvider>
);
