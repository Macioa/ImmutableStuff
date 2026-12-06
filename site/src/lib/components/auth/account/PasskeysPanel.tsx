/**
 * Account modal panel: lists, adds, renames and removes the user's passkeys.
 *
 * @module components/auth/account/PasskeysPanel
 * @example
 * ```tsx
 * import { PasskeysPanel } from "@components/auth/account/PasskeysPanel";
 * <PasskeysPanel />;
 * ```
 */
import React, { useEffect, useState } from "react";
import { Button, List, Typography } from "antd";
import {
  addPasskey,
  deletePasskey,
  listPasskeys,
  renamePasskey,
  type Passkey,
} from "../../../requests/Passkeys";
import { PanelHeader, attempt, type PanelProps } from "./panel";

// Lists the signed-in user's passkeys; add, rename and revoke them.
export const PasskeysPanel: React.FC<PanelProps> = () => {
  const [keys, setKeys] = useState<Passkey[]>([]),
    refresh = () => attempt(listPasskeys()).then(setKeys),
    run = (action: Promise<unknown>) => attempt(action).then(refresh);

  useEffect(() => {
    refresh();
  }, []);

  return (
    <>
      <PanelHeader title="Passkeys">
        Sign in with your device's fingerprint, face or PIN. Click a name to rename it.
      </PanelHeader>
      <List
        dataSource={keys}
        locale={{ emptyText: "No passkeys yet" }}
        renderItem={(key) => (
          <List.Item
            actions={[
              <Button danger size="small" onClick={() => run(deletePasskey(key.id))}>
                Remove
              </Button>,
            ]}
          >
            <Typography.Text editable={{ onChange: (label) => run(renamePasskey(key.id, label)) }}>
              {key.label}
            </Typography.Text>
          </List.Item>
        )}
      />
      <Button type="primary" onClick={() => run(addPasskey(navigator.platform || "Passkey"))}>
        Add a passkey
      </Button>
    </>
  );
};
