/**
 * Account modal panel: signs the user out of every other session.
 *
 * @module components/auth/account/SessionsPanel
 * @example
 * ```tsx
 * import { SessionsPanel } from "@components/auth/account/SessionsPanel";
 * <SessionsPanel />;
 * ```
 */
import React from "react";
import { Button, Popconfirm } from "antd";
import { useDispatch } from "react-redux";
import type { Dispatch } from "redux";
import { signOutEverywhere } from "../../../requests/Account";
import { logoutUser } from "../../../requests/User";
import { PanelHeader, attempt, type PanelProps } from "./panel";

export const SessionsPanel: React.FC<PanelProps> = () => {
  const dispatch = useDispatch<Dispatch>(),
    signOutAll = () =>
      attempt(signOutEverywhere()).then(() => logoutUser(dispatch).catch(() => null));

  return (
    <>
      <PanelHeader title="Sessions">
        Signed in somewhere you don't recognise? Sign out every device, including this one.
      </PanelHeader>
      <Popconfirm title="Sign out on every device?" onConfirm={signOutAll}>
        <Button danger>Sign out everywhere</Button>
      </Popconfirm>
    </>
  );
};
