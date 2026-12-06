/**
 * Account modal panel: lists, sends and withdraws invitations to create an account.
 *
 * @module components/auth/account/InvitationsPanel
 * @example
 * ```tsx
 * import { InvitationsPanel } from "@components/auth/account/InvitationsPanel";
 * <InvitationsPanel />;
 * ```
 */
import React, { useEffect, useState } from "react";
import { Button, Form, Input, List, Typography } from "antd";
import {
  listInvitations,
  createInvitation,
  withdrawInvitation,
  inviteLink,
  type Invitation,
} from "../../../requests/Passkeys";
import { PanelHeader, attempt, type PanelProps } from "./panel";

// Requires the "invitations" access tag; the server answers 403 otherwise.
export const InvitationsPanel: React.FC<PanelProps> = () => {
  const [form] = Form.useForm(),
    [pending, setPending] = useState<Invitation[]>([]),
    [link, setLink] = useState<string>(""),
    refresh = () => attempt(listInvitations()).then(setPending),
    // Leave email empty for an open invitation: the invitee picks their own.
    invite = ({ email, note }: { email?: string; note?: string }) =>
      attempt(createInvitation({ ...(email ? { email } : {}), ...(note ? { note } : {}) })).then(
        (invitation) => {
          setLink(inviteLink(invitation.token!));
          form.resetFields();
          return refresh();
        },
      );

  useEffect(() => {
    refresh();
  }, []);

  return (
    <>
      <PanelHeader title="Invitations">Invite people to create an account.</PanelHeader>
      <Form form={form} layout="vertical" onFinish={invite}>
        <Form.Item name="email" label="Email (optional)">
          <Input placeholder="Leave empty to let the invitee choose" />
        </Form.Item>
        <Form.Item name="note" label="Note">
          <Input />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Create invitation
        </Button>
      </Form>
      {link && (
        <Typography.Paragraph copyable style={{ marginTop: 16 }} data-testid="invite-link">
          {link}
        </Typography.Paragraph>
      )}
      <List
        header="Pending"
        dataSource={pending}
        renderItem={(invitation) => (
          <List.Item
            actions={[
              <Button
                size="small"
                onClick={() => attempt(withdrawInvitation(invitation.id)).then(refresh)}
              >
                Withdraw
              </Button>,
            ]}
          >
            {invitation.email || invitation.note || "Open invitation"}
          </List.Item>
        )}
      />
    </>
  );
};
