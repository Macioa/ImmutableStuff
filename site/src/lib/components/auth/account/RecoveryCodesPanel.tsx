/**
 * Account modal panel: shows how many recovery codes are left and issues a new batch.
 *
 * @module components/auth/account/RecoveryCodesPanel
 * @example
 * ```tsx
 * import { RecoveryCodesPanel } from "@components/auth/account/RecoveryCodesPanel";
 * <RecoveryCodesPanel />;
 * ```
 */
import React, { useState } from "react";
import { Button, Popconfirm, Statistic, Typography } from "antd";
import { regenerateRecoveryCodes } from "../../../requests/Passkeys";
import { RecoveryCodeList } from "../RecoveryCodes";
import { PanelHeader, attempt, type PanelProps } from "./panel";

// Codes are only ever shown once, so a fresh batch is the only way to see codes again.
export const RecoveryCodesPanel: React.FC<PanelProps> = ({ security, refresh }) => {
  const [codes, setCodes] = useState<string[]>([]),
    regenerate = () =>
      attempt(regenerateRecoveryCodes()).then((fresh) => {
        setCodes(fresh);
        return refresh();
      });

  return (
    <>
      <PanelHeader title="Recovery codes">
        Each code signs you in once if you lose your passkeys and password. Keep them somewhere
        safe.
      </PanelHeader>
      <Statistic title="Codes left" value={security?.recovery_codes_remaining ?? 0} />
      {codes.length > 0 && (
        <section className="account-codes">
          <Typography.Text strong>Save these now. They won't be shown again.</Typography.Text>
          <RecoveryCodeList codes={codes} />
        </section>
      )}
      <Popconfirm
        title="Generate new recovery codes?"
        description="Your current codes stop working."
        onConfirm={regenerate}
      >
        <Button type="primary">Generate new recovery codes</Button>
      </Popconfirm>
    </>
  );
};
