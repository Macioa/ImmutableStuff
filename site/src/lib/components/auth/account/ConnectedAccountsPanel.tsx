/**
 * Account modal panel: lists, links and unlinks the user's OAuth accounts.
 *
 * @module components/auth/account/ConnectedAccountsPanel
 * @example
 * ```tsx
 * import { ConnectedAccountsPanel } from "@components/auth/account/ConnectedAccountsPanel";
 * <ConnectedAccountsPanel />;
 * ```
 */
import React, { useCallback, useEffect, useState } from "react";
import { Button, List, Popconfirm, Typography, message } from "antd";
import {
  listOAuthAccounts,
  oauthLinkToken,
  unlinkOAuthAccount,
  type OAuthAccount,
} from "../../../requests/Account";
import {
  AUTH_URL,
  initiateOAuth,
  requestOAuthProviders,
  type OAuthProvider,
} from "../../../requests/User";
import { OAuthButtons } from "../OAuthButtons";
import { PanelHeader, attempt, type PanelProps } from "./panel";

const AUTH_ORIGIN = new URL(AUTH_URL).origin;

// OAuth accounts linked to this user: several are allowed, even from one provider.
export const ConnectedAccountsPanel: React.FC<PanelProps> = () => {
  const [accounts, setAccounts] = useState<OAuthAccount[]>([]),
    [providers, setProviders] = useState<OAuthProvider[]>([]),
    load = useCallback(() => attempt(listOAuthAccounts()).then(setAccounts), []),
    connect = (provider: string) =>
      attempt(oauthLinkToken()).then((token) => initiateOAuth(provider, undefined, token)),
    remove = (id: string) =>
      attempt(unlinkOAuthAccount(id)).then(() => {
        message.success("Account removed");
        return load();
      }),
    label = (name: string) => providers.find((p) => p.name === name)?.label || name;

  useEffect(() => {
    load();
    requestOAuthProviders().then(setProviders);
  }, [load]);

  // The OAuth popup reports back once the provider account is linked
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== AUTH_ORIGIN) return;
      if (event.data?.type === "oauth_linked") {
        message.success(`${event.data.provider} account connected`);
        load();
      }
      if (event.data?.type === "oauth_error") message.error(event.data.error);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [load]);

  return (
    <>
      <PanelHeader title="Connected accounts">
        Sign in with any of these. You can connect more than one, even from the same provider.
      </PanelHeader>
      <List
        className="account-list"
        locale={{ emptyText: "No connected accounts yet" }}
        dataSource={accounts}
        renderItem={(account) => (
          <List.Item
            actions={[
              <Popconfirm
                key="remove"
                title={`Remove this ${label(account.provider)} account?`}
                description="You can no longer sign in with it."
                onConfirm={() => remove(account.id)}
              >
                <Button size="small" danger>
                  Remove
                </Button>
              </Popconfirm>,
            ]}
          >
            <List.Item.Meta
              title={label(account.provider)}
              description={
                <Typography.Text type="secondary">
                  {account.provider_email || "No email shared"} · connected{" "}
                  {new Date(account.inserted_at).toLocaleDateString()}
                </Typography.Text>
              }
            />
          </List.Item>
        )}
      />
      {providers.length > 0 ? (
        <section className="account-connect">
          <Typography.Text strong>Connect another account</Typography.Text>
          <OAuthButtons onSelect={connect} showPrivacy />
        </section>
      ) : (
        <Typography.Paragraph type="secondary">
          No sign-in providers are set up on this server yet
          (config/&lt;env&gt;/external_service_keys/oauth.exs).
        </Typography.Paragraph>
      )}
    </>
  );
};
