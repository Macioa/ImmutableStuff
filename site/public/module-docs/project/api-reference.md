# ExampleProject v0.1.0 - API Reference

## Modules

- example_project
  - [ExampleProject](ExampleProject.md): ExampleProject keeps the contexts that define your domain
and business logic.
  - [ExampleProject.Application](ExampleProject.Application.md): Starts the lib app: joins the cluster hosts (config :connections or CLUSTER_HOSTS) through
libcluster, and supervises the cluster monitor and ExampleProject.PubSub.
  - [ExampleProject.ClusterMonitor](ExampleProject.ClusterMonitor.md): Monitors cluster node events and emits telemetry.
  - [ExampleProject.Infisical.Api](ExampleProject.Infisical.Api.md): Infisical REST calls: universal auth login and raw secrets.
  - [ExampleProject.Infisical.BrowserLogin](ExampleProject.Infisical.BrowserLogin.md): Dev login without the Infisical CLI: opens <base_url>/login?callback_port=<port> and waits
for the Infisical web app to POST the session back to a one-shot listener on 127.0.0.1.
  - [ExampleProject.Infisical.ConfigProvider](ExampleProject.Infisical.ConfigProvider.md): Fills blank external service keys and connection settings from Infisical before the app starts.
  - [ExampleProject.Infisical.Project](ExampleProject.Infisical.Project.md): Dev only: finds the Infisical project named after the app, or creates it, and writes its id
into every config/<env>/connections/infisical.exs so other envs use it too.
  - [ExampleProject.Mailer](ExampleProject.Mailer.md): Sends email. The adapter is chosen in config/runtime.exs from external_service_keys/email.exs.
  - [ExampleProject.Mailpit](ExampleProject.Mailpit.md): Local email inbox for dev.
  - [ExampleProject.OSAdapter](ExampleProject.OSAdapter.md): Simple OS commands with Windows and Unix versions.
  - [ExampleProject.Plugs.ListAsJSON](ExampleProject.Plugs.ListAsJSON.md): A plug for controllers that allows lists to be sent as top-level JSON arrays
without needing to wrap them in an object. It detects the "_json" param and
elevates it to the top level.
  - [ExampleProject.Plugs.ValidateBinaryId](ExampleProject.Plugs.ValidateBinaryId.md): Plug that answers 400 through the fallback controller when the request's "id" param is not a
UUID. Requires a :fallback controller.
  - [ExampleProject.Swagger](ExampleProject.Swagger.md): Swagger for every Phoenix app in the umbrella, each on its own server. A release writes each
app's spec from its router (`mix swagger.update`, when `auto_swagger` is on), and the app
serves it with Swagger UI at /swaggerui (when `serve_swagger` is on). Both flags sit under
`config :example_project, :swagger` in each env's config.
  - [ExampleProject.Swagger.Spec](ExampleProject.Swagger.Spec.md): Serves an app's OpenAPI spec at /openapi.json: the routes its release wrote to priv, with the
app's ApiSpec overrides merged over them on each request, so URLs that depend on where things
run (the auth app's) come from the runtime config.
  - [ExampleProject.Tasks.ExportConfig](ExampleProject.Tasks.ExportConfig.md): Writes the :ui config groups to a UI's .env as VITE_<GROUP>_<KEY> variables, so the React app
reads them through import.meta.env.
  - [ExampleProject.Utils.Chunk](ExampleProject.Utils.Chunk.md): Runs work over a list in chunks (1000 by default) and merges chunked results, so batch
inserts and updates stay under the database's parameter limits.
  - [ExampleProject.Utils.DynamicQuery](ExampleProject.Utils.DynamicQuery.md): A utility module for building dynamic queries based on controller level restful query params.
Pass the params and schema to by_schema to convert the restful query to a database query.
  - [ExampleProject.Utils.MapUtil](ExampleProject.Utils.MapUtil.md): Map helpers for params that may use atom or string keys.
  - [ExampleProject.Utils.Paginate](ExampleProject.Utils.Paginate.md): Pagination through Scrivener: runs a query a page at a time and returns the entries with the
page details.
  - [ExampleProject.ViteDevSupervisor](ExampleProject.ViteDevSupervisor.md): Dev only: starts each UI's Vite dev server, restarts servers that exit, and stops the Vite
processes it left behind when the web app stops. Under `mix phx.server` it also opens each
UI (at the URL Vite prints), the LiveDashboard and Swagger UI in the browser, once per run.
Set `NO_BROWSER=1` to skip that.

- example_project_admin
  - [AdminWeb](AdminWeb.md): The entrypoint for defining your web interface, such
as controllers, components, channels, and so on.
  - [AdminWeb.ApiSpec](AdminWeb.ApiSpec.md): What `ExampleProject.Swagger.Spec` merges over this app's spec each time it serves /openapi.json:
the server and, once auth is added, its security schemes, with URLs from the runtime config.
  - [AdminWeb.Application](AdminWeb.Application.md): Starts the API app: its telemetry and endpoint.
  - [AdminWeb.Endpoint](AdminWeb.Endpoint.md): The API app's HTTP endpoint: static files, the /socket channels and the router, with the
session and request plugs in front.
  - [AdminWeb.ErrorJSON](AdminWeb.ErrorJSON.md): Renders the API app's JSON error bodies, invoked by its endpoint on errors.
  - [AdminWeb.FallbackController](AdminWeb.FallbackController.md): Translates controller action results into valid `Plug.Conn` responses.
  - [AdminWeb.Gettext](AdminWeb.Gettext.md): A module providing Internationalization with a gettext-based API.
  - [AdminWeb.PageController](AdminWeb.PageController.md): Serves a UI's built index.html from priv/static, or redirects to the UI's own server when it
runs apart from this release.
  - [AdminWeb.Router](AdminWeb.Router.md): Routes the API app's requests: cluster status at /nodes, the UI at / and JSON under /api.
Generated routes are added below the IMMUTABLE ROUTER marker.
  - [AdminWeb.StatusController](AdminWeb.StatusController.md): Reports the cluster: this node, the connected nodes and their count, as JSON.
  - [AdminWeb.Telemetry](AdminWeb.Telemetry.md): Supervises the telemetry poller and lists the Phoenix and VM metrics for the API app.
  - [AdminWeb.UserSocket](AdminWeb.UserSocket.md): The API app's Phoenix socket at /socket: accepts every connection; channels are added with
channel/3.

- example_project_auth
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
`config :example_project, recovery_code_count: 12` (config/config.exs).
  - [AuthWeb.Accounts.TwoFactor](AuthWeb.Accounts.TwoFactor.md): Second factors for password sign-in: an authenticator app (TOTP) and codes sent by email.
  - [AuthWeb.Accounts.User](AuthWeb.Accounts.User.md): Ecto schema for a user (through Ithibati): email, hashed password, confirmation and the
changesets for registering and changing them.
  - [AuthWeb.Accounts.UserAccess](AuthWeb.Accounts.UserAccess.md): Ecto schema giving a user an access tag or group.
  - [AuthWeb.Accounts.UserNotifier](AuthWeb.Accounts.UserNotifier.md): Every email the auth app sends, as themed HTML with a plain-text part.
  - [AuthWeb.Accounts.UserToken](AuthWeb.Accounts.UserToken.md): Ecto schema for session and email tokens: builds them and the queries that verify them.
  - [AuthWeb.ApiSchemas](AuthWeb.ApiSchemas.md): OpenAPI schemas shared by the JSON controllers' `__openapi__/0` declarations: the user that
AuthWeb.UserJSON renders and the bodies every sign-in path answers with.
  - [AuthWeb.ApiSpec](AuthWeb.ApiSpec.md): What `ExampleProject.Swagger.Spec` merges over this app's spec each time it serves /openapi.json:
the server and, once auth is added, its security schemes, with URLs from the runtime config.
  - [AuthWeb.ApiTokenJSONController](AuthWeb.ApiTokenJSONController.md): Issues a signed-in user a short-lived access token for the API apps.
  - [AuthWeb.Application](AuthWeb.Application.md): Starts the API app: its telemetry and endpoint.
  - [AuthWeb.ChangesetJSON](AuthWeb.ChangesetJSON.md): Renders changeset errors as JSON.
  - [AuthWeb.Endpoint](AuthWeb.Endpoint.md): The API app's HTTP endpoint: static files, the /socket channels and the router, with the
session and request plugs in front.
  - [AuthWeb.ErrorJSON](AuthWeb.ErrorJSON.md): Renders the API app's JSON error bodies, invoked by its endpoint on errors.
  - [AuthWeb.FallbackController](AuthWeb.FallbackController.md): Translates controller action results into valid `Plug.Conn` responses.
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
  - [AuthWeb.SwaggerOAuthController](AuthWeb.SwaggerOAuthController.md): OAuth2 endpoints for Swagger UI's Authorize button, so it can call the API apps with an access
token. The password grant signs in with email and password. The authorization code grant (with
PKCE) signs in through a configured OAuth provider and returns a short-lived, encrypted code.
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

- example_project_auth_db
  - [ExampleProject.AuthRepo](ExampleProject.AuthRepo.md): The Ecto repo for this database: SQLite in dev and test when the project uses SQLite,
Postgres otherwise.
  - [ExampleProjectAuthDb.Application](ExampleProjectAuthDb.Application.md): Starts the database app's repo. Apps that use this database depend on its app, so it starts
first.

- example_project_billing
  - [BillingWeb](BillingWeb.md): The entrypoint for defining your web interface, such
as controllers, components, channels, and so on.
  - [BillingWeb.ApiSchemas](BillingWeb.ApiSchemas.md): OpenAPI schemas for PaymentsJSONController's `__openapi__/0`: plans, payments, subscriptions and
purchases as the controller renders them (Map.take of the schema fields).
  - [BillingWeb.ApiSpec](BillingWeb.ApiSpec.md): What `ExampleProject.Swagger.Spec` merges over this app's spec each time it serves /openapi.json:
the server and, once auth is added, its security schemes, with URLs from the runtime config.
  - [BillingWeb.Application](BillingWeb.Application.md): Starts the API app: its telemetry and endpoint.
  - [BillingWeb.Endpoint](BillingWeb.Endpoint.md): The API app's HTTP endpoint: static files, the /socket channels and the router, with the
session and request plugs in front.
  - [BillingWeb.ErrorJSON](BillingWeb.ErrorJSON.md): Renders the API app's JSON error bodies, invoked by its endpoint on errors.
  - [BillingWeb.FallbackController](BillingWeb.FallbackController.md): Translates controller action results into valid `Plug.Conn` responses.
  - [BillingWeb.Gettext](BillingWeb.Gettext.md): A module providing Internationalization with a gettext-based API.
  - [BillingWeb.PageController](BillingWeb.PageController.md): Serves a UI's built index.html from priv/static, or redirects to the UI's own server when it
runs apart from this release.
  - [BillingWeb.Payments](BillingWeb.Payments.md): Plans, subscriptions, purchases and payments, per billing account.
  - [BillingWeb.Payments.BillingAccount](BillingWeb.Payments.BillingAccount.md): Billing for one auth account: its provider customer ids. account_id is the auth account's id;
the account tree is read from auth when needed, never copied here.
  - [BillingWeb.Payments.Gateway](BillingWeb.Payments.Gateway.md): The payment processor billing calls. The default adapter is `BillingWeb.Payments.Gateway.MishkaPay`
(Stripe and PayPal through mishka_pay). Write another module with these callbacks and set it
  - [BillingWeb.Payments.Gateway.Fake](BillingWeb.Payments.Gateway.Fake.md): A gateway that charges nothing, for tests and for dev before keys exist.
  - [BillingWeb.Payments.Gateway.MishkaPay](BillingWeb.Payments.Gateway.MishkaPay.md): Gateway adapter over mishka_pay. Keys come from `BillingWeb.Payments.Keys` for each tenant (the
master account); mishka_pay adds providers beyond Stripe and PayPal as its own plugins.
  - [BillingWeb.Payments.Keys](BillingWeb.Payments.Keys.md): Payment keys per provider and tenant (a master account id). Every tenant shares the project's
keys, resolved at boot into `config :example_project_billing, :payments` from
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

- example_project_billing_db
  - [ExampleProject.BillingRepo](ExampleProject.BillingRepo.md): The Ecto repo for this database: SQLite in dev and test when the project uses SQLite,
Postgres otherwise.
  - [ExampleProjectBillingDb.Application](ExampleProjectBillingDb.Application.md): Starts the database app's repo. Apps that use this database depend on its app, so it starts
first.

- example_project_db
  - [ExampleProject.Repo](ExampleProject.Repo.md): The Ecto repo for this database: SQLite in dev and test when the project uses SQLite,
Postgres otherwise.
  - [ExampleProjectDb.Application](ExampleProjectDb.Application.md): Starts the database app's repo. Apps that use this database depend on its app, so it starts
first.

- example_project_emails_queue
  - [ExampleProjectEmailsQueue](ExampleProjectEmailsQueue.md): The "emails" queue. Its entry is in `config :imm_queue, queues_and_streams` (config/config.exs).
Add a worker with `immutable -add_worker <name> -queue emails`.

- example_project_example_db
  - [ExampleProject.ExampleRepo](ExampleProject.ExampleRepo.md): The Ecto repo for this database: SQLite in dev and test when the project uses SQLite,
Postgres otherwise.
  - [ExampleProjectExampleDb.Application](ExampleProjectExampleDb.Application.md): Starts the database app's repo. Apps that use this database depend on its app, so it starts
first.

- example_project_send_email_worker
  - [ExampleProjectSendEmailWorker](ExampleProjectSendEmailWorker.md): Runs each message of the "emails" queue (config :imm_queue, config/config.exs).
Return `:ok` or `{:ok, _}` on success; `{:error, _}`, a raise or an exit fails the message.

- example_project_web
  - [ExampleProjectWeb](ExampleProjectWeb.md): The entrypoint for defining your web interface, such
as controllers, components, channels, and so on.
  - [ExampleProjectWeb.ApiSpec](ExampleProjectWeb.ApiSpec.md): What `ExampleProject.Swagger.Spec` merges over this app's spec each time it serves /openapi.json:
the server and, once auth is added, its security schemes, with URLs from the runtime config.
  - [ExampleProjectWeb.Application](ExampleProjectWeb.Application.md): Starts the web app: telemetry, the endpoint and, in dev, the Vite dev servers for the UIs.
  - [ExampleProjectWeb.Endpoint](ExampleProjectWeb.Endpoint.md): The web app's HTTP endpoint: serves static files and the UIs, the /socket channels and
the router, with the session and request plugs in front.
  - [ExampleProjectWeb.ErrorJSON](ExampleProjectWeb.ErrorJSON.md): This module is invoked by your endpoint in case of errors on JSON requests.
  - [ExampleProjectWeb.FallbackController](ExampleProjectWeb.FallbackController.md): Translates controller action results into valid `Plug.Conn` responses.
  - [ExampleProjectWeb.Gettext](ExampleProjectWeb.Gettext.md): A module providing Internationalization with a gettext-based API.
  - [ExampleProjectWeb.PageController](ExampleProjectWeb.PageController.md): Serves a UI's built index.html from priv/static, or redirects to the UI's own server when it
runs apart from this release.
  - [ExampleProjectWeb.Plugs.ApiAuth](ExampleProjectWeb.Plugs.ApiAuth.md): Requires a bearer token issued by the auth app: a PASETO access token,
checked by its signature, or a session token, checked in the shared database.
  - [ExampleProjectWeb.Router](ExampleProjectWeb.Router.md): Routes requests to the web app's controllers: the UI at /, cluster status at /nodes and
JSON under /api. Generated routes are added below the IMMUTABLE ROUTER marker.
  - [ExampleProjectWeb.StatusController](ExampleProjectWeb.StatusController.md): Reports the cluster: this node, the connected nodes and their count, as JSON.
  - [ExampleProjectWeb.Telemetry](ExampleProjectWeb.Telemetry.md): Supervises the telemetry poller and lists the Phoenix, Ecto and VM metrics shown by the
LiveDashboard.
  - [ExampleProjectWeb.UserSocket](ExampleProjectWeb.UserSocket.md): The web app's Phoenix socket at /socket: accepts every connection; channels are added with
channel/3.

## Mix Tasks

- example_project
  - [mix compile.custom_compiler](Mix.Tasks.Compile.CustomCompiler.md): Mix compiler that runs after the Elixir compilers: prunes stale files from the _build priv copy,
exports the :ui config to each UI's .env, and builds the UIs a release holds.
  - [mix infisical.add_local_keys](Mix.Tasks.Infisical.AddLocalKeys.md): Copies every non-blank key from config/<env>/external_service_keys/*.exs and every non-blank
setting from config/<env>/connections/*.exs into the Infisical project, as <GROUP>_<KEY>
(e.g. email: [api_key: "..."] -> EMAIL_API_KEY, cluster: [hosts: "..."] -> CLUSTER_HOSTS).
  - [mix release.component](Mix.Tasks.Release.Component.md): Releases one component (`mix release <name>`) together with the databases it depends on,
so their repos start with it, and moves the release to a directory. A database joins only
when it is declared in `config :imm_release_manager, components:` (`db: {:my_app_db, db: []}`)
and the component reaches its app through `in_umbrella` deps. Others stay out. The release
is started as `bin/<name>` whichever databases it holds.
  - [mix swagger.update](Mix.Tasks.Swagger.Update.md): Infers an OpenAPI 3.1 spec of each app's /api routes from its router, JSON views and Ecto
schemas (PhoenixSpec) and writes it to the app's `priv/openapi.json`, which
`ExampleProject.Swagger.Spec` serves at /openapi.json. A release runs it for the apps it holds (when
`auto_swagger` is on); run it yourself to see route changes in development.

- example_project_auth
  - [mix example_project_auth.setup_code](Mix.Tasks.ExampleProjectAuth.SetupCode.md): Run again to rotate the code. Print it only to the operator's terminal.

