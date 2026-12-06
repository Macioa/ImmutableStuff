# Docsite2 v0.1.0 - API Reference

## Modules

- docsite2
  - [Docsite2](Docsite2.md): Docsite2 keeps the contexts that define your domain
and business logic.
  - [Docsite2.Application](Docsite2.Application.md): Starts the lib app: joins the cluster hosts (config :connections or CLUSTER_HOSTS) through
libcluster, and supervises the cluster monitor and Docsite2.PubSub.
  - [Docsite2.ClusterMonitor](Docsite2.ClusterMonitor.md): Monitors cluster node events and emits telemetry.
  - [Docsite2.Infisical.Api](Docsite2.Infisical.Api.md): Infisical REST calls: universal auth login and raw secrets.
  - [Docsite2.Infisical.BrowserLogin](Docsite2.Infisical.BrowserLogin.md): Dev login without the Infisical CLI: opens <base_url>/login?callback_port=<port> and waits
for the Infisical web app to POST the session back to a one-shot listener on 127.0.0.1.
  - [Docsite2.Infisical.ConfigProvider](Docsite2.Infisical.ConfigProvider.md): Fills blank external service keys and connection settings from Infisical before the app starts.
  - [Docsite2.Infisical.Project](Docsite2.Infisical.Project.md): Dev only: finds the Infisical project named after the app, or creates it, and writes its id
into every config/<env>/connections/infisical.exs so other envs use it too.
  - [Docsite2.Invoice](Docsite2.Invoice.md): The Docsite2.Invoice Ecto schema and its changeset.
  - [Docsite2.InvoiceContext](Docsite2.InvoiceContext.md): The InvoiceContext context: create, get, list, update and delete invoices, one or many.
  - [Docsite2.Mailer](Docsite2.Mailer.md): Sends email. The adapter is chosen in config/runtime.exs from external_service_keys/email.exs.
  - [Docsite2.Mailpit](Docsite2.Mailpit.md): Local email inbox for dev. The web endpoint runs `install_and_run/0` as a watcher:
it downloads Mailpit 1.34.0 for this OS into _build/mailpit once, then runs it.
Inbox: http://localhost:8025. Never installed or started outside dev.
  - [Docsite2.OSAdapter](Docsite2.OSAdapter.md): Simple OS commands with Windows and Unix versions.
  - [Docsite2.Plugs.ListAsJSON](Docsite2.Plugs.ListAsJSON.md): A plug for controllers that allows lists to be sent as top-level JSON arrays
without needing to wrap them in an object. It detects the "_json" param and
elevates it to the top level.
  - [Docsite2.Plugs.ValidateBinaryId](Docsite2.Plugs.ValidateBinaryId.md): Plug that answers 400 through the fallback controller when the request's "id" param is not a
UUID. Requires a :fallback controller.
  - [Docsite2.Tasks.ExportConfig](Docsite2.Tasks.ExportConfig.md): Writes the :ui config groups to a UI's .env as VITE_<GROUP>_<KEY> variables, so the React app
reads them through import.meta.env.
  - [Docsite2.Utils.Chunk](Docsite2.Utils.Chunk.md): Runs work over a list in chunks (1000 by default) and merges chunked results, so batch
inserts and updates stay under the database's parameter limits.
  - [Docsite2.Utils.DynamicQuery](Docsite2.Utils.DynamicQuery.md): A utility module for building dynamic queries based on controller level restful query params.
Pass the params and schema to by_schema to convert the restful query to a database query.
  - [Docsite2.Utils.MapUtil](Docsite2.Utils.MapUtil.md): Map helpers for params that may use atom or string keys.
  - [Docsite2.Utils.Paginate](Docsite2.Utils.Paginate.md): Pagination through Scrivener: runs a query a page at a time and returns the entries with the
page details.
  - [Docsite2.ViteDevSupervisor](Docsite2.ViteDevSupervisor.md): Dev only: starts each UI's Vite dev server, restarts servers that exit, and stops the Vite
processes it left behind when the web app stops.

- docsite2_auth
  - [AuthWeb](AuthWeb.md): The entrypoint for defining your web interface, such
as controllers, components, channels, and so on.
  - [AuthWeb.AccountEmailJSONController](AuthWeb.AccountEmailJSONController.md): Changes the signed-in user's email, verifying it first while require_2fa is on.
  - [AuthWeb.Accounts](AuthWeb.Accounts.md): The Accounts context.
  - [AuthWeb.Accounts.AccessGroup](AuthWeb.Accounts.AccessGroup.md): Ecto schema for an access group: a named set of access tags given to users together.
  - [AuthWeb.Accounts.AccessTag](AuthWeb.Accounts.AccessTag.md): Ecto schema for an access tag: one permission that routes can require.
  - [AuthWeb.Accounts.Account](AuthWeb.Accounts.Account.md): Ecto schema for an account: the space users belong to, with an optional master account
above it, and the query for an account's hierarchy.
  - [AuthWeb.Accounts.AccountAccess](AuthWeb.Accounts.AccountAccess.md): Ecto schema joining a user to an account they can reach.
  - [AuthWeb.Accounts.ApiToken](AuthWeb.Accounts.ApiToken.md): Short-lived PASETO v4.public access tokens for API nodes.
  - [AuthWeb.Accounts.EmailChange](AuthWeb.Accounts.EmailChange.md): Changing a signed-in user's email. Every account has one. While the server requires
two-factor (`require_2fa`), a new email is only saved once the code sent to it comes
back; otherwise it changes right away.
  - [AuthWeb.Accounts.EmailTemplate](AuthWeb.Accounts.EmailTemplate.md): The HTML and plain-text bodies for every auth email, in the app's theme: navy
surfaces, a cyan-to-purple accent and a glowing title. Email clients ignore
stylesheets, so every style is inline and the layout is tables.
  - [AuthWeb.Accounts.GroupTag](AuthWeb.Accounts.GroupTag.md): Ecto schema joining an access group to the access tags it grants.
  - [AuthWeb.Accounts.Invitation](AuthWeb.Accounts.Invitation.md): Ecto schema for an invitation: an emailed, single-use link that lets a new user register
(through Ithibati).
  - [AuthWeb.Accounts.OAuthAccounts](AuthWeb.Accounts.OAuthAccounts.md): OAuth accounts linked to users. A user can link any number of them, several from the
same provider too; each provider account belongs to one user.
  - [AuthWeb.Accounts.OAuthState](AuthWeb.Accounts.OAuthState.md): Ecto schema for a pending OAuth sign-in: the state value sent to the provider, checked on its
callback and removed once expired.
  - [AuthWeb.Accounts.OAuthToken](AuthWeb.Accounts.OAuthToken.md): Ecto schema for a provider's tokens on a linked OAuth account.
  - [AuthWeb.Accounts.Recovery](AuthWeb.Accounts.Recovery.md): Issues recovery codes in the configured batch size:
`config :docsite2, recovery_code_count: 12` (config/config.exs).
  - [AuthWeb.Accounts.TwoFactor](AuthWeb.Accounts.TwoFactor.md): Second factors for password sign-in: an authenticator app (TOTP) and codes sent by email.
  - [AuthWeb.Accounts.User](AuthWeb.Accounts.User.md): Ecto schema for a user (through Ithibati): email, hashed password, confirmation and the
changesets for registering and changing them.
  - [AuthWeb.Accounts.UserAccess](AuthWeb.Accounts.UserAccess.md): Ecto schema giving a user an access tag or group.
  - [AuthWeb.Accounts.UserNotifier](AuthWeb.Accounts.UserNotifier.md): Every email the auth app sends, as themed HTML with a plain-text part.
  - [AuthWeb.Accounts.UserToken](AuthWeb.Accounts.UserToken.md): Ecto schema for session and email tokens: builds them and the queries that verify them.
  - [AuthWeb.ApiTokenJSONController](AuthWeb.ApiTokenJSONController.md): Issues a signed-in user a short-lived access token for the API apps.
  - [AuthWeb.Application](AuthWeb.Application.md): Starts the API app: its telemetry and endpoint.
  - [AuthWeb.ChangesetJSON](AuthWeb.ChangesetJSON.md): Renders changeset errors as JSON.
  - [AuthWeb.Endpoint](AuthWeb.Endpoint.md): The API app's HTTP endpoint: static files, the /socket channels and the router, with the
session and request plugs in front.
  - [AuthWeb.ErrorJSON](AuthWeb.ErrorJSON.md): Renders the API app's JSON error bodies, invoked by its endpoint on errors.
  - [AuthWeb.FallbackController](AuthWeb.FallbackController.md): Translates controller action results into valid Plug.Conn responses.
  - [AuthWeb.Gettext](AuthWeb.Gettext.md): A module providing Internationalization with a gettext-based API.
  - [AuthWeb.InvitationJSONController](AuthWeb.InvitationJSONController.md): Lists, sends and withdraws invitations for operators.
  - [AuthWeb.OAuth.Adapter](AuthWeb.OAuth.Adapter.md): Runs the OAuth2 authorization code flow for any `AuthWeb.OAuth.Provider`.
  - [AuthWeb.OAuth.Provider](AuthWeb.OAuth.Provider.md): Behaviour for OAuth providers.
  - [AuthWeb.OAuth.Providers.Discord](AuthWeb.OAuth.Providers.Discord.md): Discord sign in. Keys live in config/<env>/external_service_keys/oauth.exs.
  - [AuthWeb.OAuth.Providers.Facebook](AuthWeb.OAuth.Providers.Facebook.md): Facebook sign in. Keys live in config/<env>/external_service_keys/oauth.exs.
  - [AuthWeb.OAuth.Providers.GitHub](AuthWeb.OAuth.Providers.GitHub.md): GitHub sign in. Keys live in config/<env>/external_service_keys/oauth.exs.
  - [AuthWeb.OAuth.Providers.Google](AuthWeb.OAuth.Providers.Google.md): Google sign in. Keys live in config/<env>/external_service_keys/oauth.exs.
  - [AuthWeb.OAuth.Providers.LinkedIn](AuthWeb.OAuth.Providers.LinkedIn.md): LinkedIn sign in. Keys live in config/<env>/external_service_keys/oauth.exs.
  - [AuthWeb.OAuth.Providers.Microsoft](AuthWeb.OAuth.Providers.Microsoft.md): Microsoft sign in. Keys live in config/<env>/external_service_keys/oauth.exs.
  - [AuthWeb.OAuth.Providers.X](AuthWeb.OAuth.Providers.X.md): X sign in. Keys live in config/<env>/external_service_keys/oauth.exs.
  - [AuthWeb.OAuthAccountJSONController](AuthWeb.OAuthAccountJSONController.md): OAuth accounts: listing, linking and removing them on the account page, and finishing
an OAuth sign-up once the person has chosen the account's email.
  - [AuthWeb.OAuthController](AuthWeb.OAuthController.md): Signs in through OAuth providers: lists the enabled ones, sends the user to a provider and
handles its callback.
  - [AuthWeb.PageController](AuthWeb.PageController.md): Serves a UI's built index.html from priv/static, or redirects to the UI's own server when it
runs apart from this release.
  - [AuthWeb.PasskeyJSONController](AuthWeb.PasskeyJSONController.md): Lists, renames and removes the signed-in user's passkeys.
  - [AuthWeb.Passkeys](AuthWeb.Passkeys.md): Ithibati handler: passkey ceremonies answer with the same JSON and bearer
token as password login, so the UI treats every sign-in alike.
  - [AuthWeb.PasswordJSONController](AuthWeb.PasswordJSONController.md): Changing, setting and resetting passwords for the UI.
  - [AuthWeb.Plugs.RequireAccess](AuthWeb.Plugs.RequireAccess.md): Restricts routes to users holding any of the listed access tags or groups.
  - [AuthWeb.RecoveryCodeJSONController](AuthWeb.RecoveryCodeJSONController.md): Shows how many recovery codes the signed-in user has left and issues a new batch.
  - [AuthWeb.Router](AuthWeb.Router.md): Routes the auth app: setup, sign-in, registration, passwords, two-factor, passkeys, OAuth,
settings and invitations, as JSON for the UI and as browser pages.
  - [AuthWeb.SecurityJSONController](AuthWeb.SecurityJSONController.md): Account security for the signed-in user: two-factor methods and the requirement toggle.
  - [AuthWeb.SetupJSONController](AuthWeb.SetupJSONController.md): First-run setup: with the operator's setup code, creates the first user and account.
  - [AuthWeb.StatusController](AuthWeb.StatusController.md): Reports the cluster: this node, the connected nodes and their count, as JSON.
  - [AuthWeb.Telemetry](AuthWeb.Telemetry.md): Supervises the telemetry poller and lists the Phoenix and VM metrics for the API app.
  - [AuthWeb.TwoFactorJSONController](AuthWeb.TwoFactorJSONController.md): Finishes a password sign-in that needs a second factor.
  - [AuthWeb.UIUrl](AuthWeb.UIUrl.md): Links in auth emails open the UI, not the auth app: `?reset=`, `?confirm=` and
`?invite=`. The UI runs on one of the origins CORS already allows, so the request's
origin is used when it is one of them.
  - [AuthWeb.UserAuth](AuthWeb.UserAuth.md): Session sign-in for the auth app: logs users in and out, loads the current user from the
session or remember-me cookie, and guards routes and LiveViews.
  - [AuthWeb.UserConfirmationController](AuthWeb.UserConfirmationController.md): Browser pages for confirming an account and resending the confirmation email.
  - [AuthWeb.UserConfirmationJSONController](AuthWeb.UserConfirmationJSONController.md): Confirms an account from the ?confirm=<token> link in the confirmation email.
  - [AuthWeb.UserJSON](AuthWeb.UserJSON.md): Renders a user as JSON for the UI.
  - [AuthWeb.UserRegistrationController](AuthWeb.UserRegistrationController.md): Browser pages for registering a user.
  - [AuthWeb.UserRegistrationJSONController](AuthWeb.UserRegistrationJSONController.md): Registers a user from the UI and signs them in.
  - [AuthWeb.UserResetPasswordController](AuthWeb.UserResetPasswordController.md): Browser pages for requesting a password reset and setting the new password.
  - [AuthWeb.UserSessionController](AuthWeb.UserSessionController.md): Browser pages for signing in and out.
  - [AuthWeb.UserSessionJSONController](AuthWeb.UserSessionJSONController.md): Signs users in and out from the UI, and signs out every session.
  - [AuthWeb.UserSettingsController](AuthWeb.UserSettingsController.md): Browser pages for a user's settings and the email change confirmation link.
  - [AuthWeb.UserSettingsJSONController](AuthWeb.UserSettingsJSONController.md): Shows and updates the signed-in user's settings for the UI.
  - [AuthWeb.UserSocket](AuthWeb.UserSocket.md): The API app's Phoenix socket at /socket: accepts every connection; channels are added with
channel/3.

- docsite2_auth_db
  - [Docsite2.AuthRepo](Docsite2.AuthRepo.md): The Ecto repo for this database: SQLite in dev and test when the project uses SQLite,
Postgres otherwise.
  - [Docsite2AuthDb.Application](Docsite2AuthDb.Application.md): Starts the database app's repo. Apps that use this database depend on its app, so it starts
first.

- docsite2_billing
  - [BillingWeb](BillingWeb.md): The entrypoint for defining your web interface, such
as controllers, components, channels, and so on.
  - [BillingWeb.Application](BillingWeb.Application.md): Starts the API app: its telemetry and endpoint.
  - [BillingWeb.Endpoint](BillingWeb.Endpoint.md): The API app's HTTP endpoint: static files, the /socket channels and the router, with the
session and request plugs in front.
  - [BillingWeb.ErrorJSON](BillingWeb.ErrorJSON.md): Renders the API app's JSON error bodies, invoked by its endpoint on errors.
  - [BillingWeb.FallbackController](BillingWeb.FallbackController.md): Translates controller action results into valid Plug.Conn responses.
  - [BillingWeb.Gettext](BillingWeb.Gettext.md): A module providing Internationalization with a gettext-based API.
  - [BillingWeb.PageController](BillingWeb.PageController.md): Serves a UI's built index.html from priv/static, or redirects to the UI's own server when it
runs apart from this release.
  - [BillingWeb.Payments](BillingWeb.Payments.md): Plans, subscriptions, purchases and payments, per billing account.
  - [BillingWeb.Payments.BillingAccount](BillingWeb.Payments.BillingAccount.md): Billing for one auth account: its provider customer ids. account_id is the auth account's id;
the account tree is read from auth when needed, never copied here.
  - [BillingWeb.Payments.Gateway](BillingWeb.Payments.Gateway.md): The payment processor billing calls. The default adapter is `BillingWeb.Payments.Gateway.MishkaPay`
(Stripe and PayPal through mishka_pay). Write another module with these callbacks and set it
  - [BillingWeb.Payments.Gateway.Fake](BillingWeb.Payments.Gateway.Fake.md): A gateway that charges nothing: checkouts open at a local URL and complete when `complete/1`
marks them paid. Set it in config/test.exs, or in dev before keys exist
  - [BillingWeb.Payments.Gateway.MishkaPay](BillingWeb.Payments.Gateway.MishkaPay.md): Gateway adapter over mishka_pay. Keys come from `BillingWeb.Payments.Keys` for each tenant (the
master account); mishka_pay adds providers beyond Stripe and PayPal as its own plugins.
  - [BillingWeb.Payments.Keys](BillingWeb.Payments.Keys.md): Payment keys per provider and tenant (a master account id). Every tenant shares the project's
keys, resolved at boot into `config :docsite2_billing, :payments` from
config/<env>/external_service_keys/payments.exs, Infisical, or env vars (STRIPE_SECRET_KEY,
PAYPAL_CLIENT_ID...). Answer per tenant here to give each master account its own.
A provider whose secret is blank answers nil, so mishka_pay reports MissingCredentials.
  - [BillingWeb.Payments.Payment](BillingWeb.Payments.Payment.md): One charge or refund through a provider, for a subscription or a purchase. Its id is the
reference the provider echoes back.
  - [BillingWeb.Payments.Purchase](BillingWeb.Payments.Purchase.md): What an account bought once. Refunding its payment refunds the purchase.
  - [BillingWeb.Payments.PurchasePlan](BillingWeb.Payments.PurchasePlan.md): A one-time purchase. coverage "self" covers the buying account, "subtree" its subaccounts too.
  - [BillingWeb.Payments.Seeds](BillingWeb.Payments.Seeds.md): Example billing data, every price $0.01. Plans are offered to every account. The demo user
demo@example.com owns Acme, which has two subaccounts, East and West
  - [BillingWeb.Payments.Subscription](BillingWeb.Payments.Subscription.md): An account's subscription to a plan. Status and periods are what the provider last answered
(MishkaPay.Subscription); user_id is the auth user who subscribed.
  - [BillingWeb.Payments.SubscriptionPlan](BillingWeb.Payments.SubscriptionPlan.md): A recurring plan. coverage "self" covers the subscribing account, "subtree" its subaccounts too.
  - [BillingWeb.Payments.WebhookListener](BillingWeb.Payments.WebhookListener.md): Syncs the payments and subscriptions a provider's webhook says changed.
  - [BillingWeb.PaymentsJSONController](BillingWeb.PaymentsJSONController.md): Plans, checkout, payments and entitlements for the signed-in user's accounts.
  - [BillingWeb.Plugs.ApiAuth](BillingWeb.Plugs.ApiAuth.md): Requires a bearer token issued by the auth app: a PASETO access token, checked by its
signature, or a session token, checked in the auth database.
  - [BillingWeb.Router](BillingWeb.Router.md): Routes the API app's requests: cluster status at /nodes, the UI at / and JSON under /api.
Generated routes are added below the IMMUTABLE ROUTER marker.
  - [BillingWeb.StatusController](BillingWeb.StatusController.md): Reports the cluster: this node, the connected nodes and their count, as JSON.
  - [BillingWeb.Telemetry](BillingWeb.Telemetry.md): Supervises the telemetry poller and lists the Phoenix and VM metrics for the API app.
  - [BillingWeb.UserSocket](BillingWeb.UserSocket.md): The API app's Phoenix socket at /socket: accepts every connection; channels are added with
channel/3.

- docsite2_db
  - [Docsite2.Repo](Docsite2.Repo.md): The Ecto repo for this database: SQLite in dev and test when the project uses SQLite,
Postgres otherwise.
  - [Docsite2Db.Application](Docsite2Db.Application.md): Starts the database app's repo. Apps that use this database depend on its app, so it starts
first.

- docsite2_emails_queue
  - [Docsite2EmailsQueue](Docsite2EmailsQueue.md): The "emails" queue. Its entry is in `config :imm_queue, queues_and_streams` (config/config.exs).
Add a worker with `immutable -add_worker <name> -queue emails`.

- docsite2_events_db
  - [Docsite2.EventsRepo](Docsite2.EventsRepo.md): The Ecto repo for this database: SQLite in dev and test when the project uses SQLite,
Postgres otherwise.
  - [Docsite2EventsDb.Application](Docsite2EventsDb.Application.md): Starts the database app's repo. Apps that use this database depend on its app, so it starts
first.

- docsite2_mailer_queue
  - [Docsite2MailerQueue](Docsite2MailerQueue.md): The "mailer" queue. Its entry is in `config :imm_queue, queues_and_streams` (config/config.exs).
Add a worker with `immutable -add_worker <name> -queue mailer`.

- docsite2_mailer_worker
  - [Docsite2MailerWorker](Docsite2MailerWorker.md): Runs each message of the "mailer" queue (config :imm_queue, config/config.exs).
Return `:ok` or `{:ok, _}` on success; `{:error, _}`, a raise or an exit fails the message.

- docsite2_web
  - [Docsite2Web](Docsite2Web.md): The entrypoint for defining your web interface, such
as controllers, components, channels, and so on.
  - [Docsite2Web.Application](Docsite2Web.Application.md): Starts the web app: telemetry, the endpoint and, in dev, the Vite dev servers for the UIs.
  - [Docsite2Web.ChatRoomChannel](Docsite2Web.ChatRoomChannel.md): The "chat_room:<room_id>" Phoenix channel: joins a room and answers its messages.
  - [Docsite2Web.Endpoint](Docsite2Web.Endpoint.md): The web app's HTTP endpoint: serves static files and the UIs, the /socket channels and
the router, with the session and request plugs in front.
  - [Docsite2Web.ErrorJSON](Docsite2Web.ErrorJSON.md): This module is invoked by your endpoint in case of errors on JSON requests.
  - [Docsite2Web.FallbackController](Docsite2Web.FallbackController.md): Translates controller action results into valid `Plug.Conn` responses.
  - [Docsite2Web.Gettext](Docsite2Web.Gettext.md): A module providing Internationalization with a gettext-based API.
  - [Docsite2Web.InvoiceController](Docsite2Web.InvoiceController.md): JSON endpoints for invoices: index, create, show, update and delete, one or many.
  - [Docsite2Web.InvoiceJSON](Docsite2Web.InvoiceJSON.md): Renders invoices for the Invoice JSON controller.
  - [Docsite2Web.PageController](Docsite2Web.PageController.md): Serves a UI's built index.html from priv/static, or redirects to the UI's own server when it
runs apart from this release.
  - [Docsite2Web.Plugs.ApiAuth](Docsite2Web.Plugs.ApiAuth.md): Requires a bearer token issued by the auth app: a PASETO access token,
checked by its signature, or a session token, checked in the shared database.
  - [Docsite2Web.Router](Docsite2Web.Router.md): Routes requests to the web app's controllers: the UI at /, cluster status at /nodes and
JSON under /api. Generated routes are added below the IMMUTABLE ROUTER marker.
  - [Docsite2Web.StatusController](Docsite2Web.StatusController.md): Reports the cluster: this node, the connected nodes and their count, as JSON.
  - [Docsite2Web.Telemetry](Docsite2Web.Telemetry.md): Supervises the telemetry poller and lists the Phoenix, Ecto and VM metrics shown by the
LiveDashboard.
  - [Docsite2Web.UserSocket](Docsite2Web.UserSocket.md): The web app's Phoenix socket at /socket: accepts every connection; channels are added with
channel/3.

## Mix Tasks

- docsite2
  - [mix compile.custom_compiler](Mix.Tasks.Compile.CustomCompiler.md): Mix compiler that runs after the Elixir compilers: prunes stale files from the _build priv copy,
exports the :ui config to each UI's .env, and builds the UIs a release holds.
  - [mix infisical.add_local_keys](Mix.Tasks.Infisical.AddLocalKeys.md): Copies every non-blank key from config/<env>/external_service_keys/*.exs and every non-blank
setting from config/<env>/connections/*.exs into the Infisical project, as <GROUP>_<KEY>
(e.g. email: [api_key: "..."] -> EMAIL_API_KEY, cluster: [hosts: "..."] -> CLUSTER_HOSTS).

- docsite2_auth
  - [mix docsite2_auth.setup_code](Mix.Tasks.Docsite2Auth.SetupCode.md): Run again to rotate the code. Print it only to the operator's terminal.

