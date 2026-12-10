/**
 * The Authentication & Security docs page: secrets with Infisical, what Phoenix provides, service
 * isolation, account security, tag/group data access and browser security (cookie-only PASETO
 * tokens and the secure vault). Each main section sits in its own coloured frame; diagrams are
 * placeholders that describe what they will show.
 *
 * @module docs/pages/Security
 * @example
 * ```tsx
 * <Security />
 * ```
 */
import type { ReactNode } from "react";
import { CodeBlock } from "./CodeBlock";
import "./dataflow.css";
import "./code.css";
import "./security.css";

const WIKI = "https://en.wikipedia.org/wiki/";

const HEX = "https://hexdocs.pm/";

const PHX = "https://hexdocs.pm/phoenix/";

const INFISICAL = "https://infisical.com/";

const PHOENIX = "https://www.phoenixframework.org/";

const ELIXIR = "https://elixir-lang.org/";

const REACT = "https://react.dev/";

const REDUX = "https://redux.js.org/";

const PASETO = "https://paseto.io/";

const MDN = "https://developer.mozilla.org/en-US/docs/";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const Wiki = ({ page, children }: { page: string; children: ReactNode }) => (
  <Ext href={`${WIKI}${page}`}>{children}</Ext>
);

const Hex = ({ path, children }: { path: string; children: ReactNode }) => (
  <Ext href={`${HEX}${path}`}>{children}</Ext>
);

const Mdn = ({ path, children }: { path: string; children: ReactNode }) => (
  <Ext href={`${MDN}${path}`}>{children}</Ext>
);

const Section = ({
  id,
  tone,
  title,
  children,
}: {
  id: string;
  tone: string;
  title: string;
  children: ReactNode;
}) => (
  <section id={id} className={`sec-section sec-${tone}`}>
    <h2>{title}</h2>
    {children}
  </section>
);

const Sub = ({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) => (
  <div className="sec-sub">
    <h3>{title}</h3>
    {children}
  </div>
);

const Why = ({ children }: { children: ReactNode }) => (
  <p className="sec-why">
    <strong>Why it matters:</strong> {children}
  </p>
);

const Diagram = ({
  title,
  contents,
  purpose,
  helps,
}: {
  title: string;
  contents: ReactNode;
  purpose: ReactNode;
  helps: ReactNode;
}) => (
  <figure className="sec-placeholder">
    <strong>Diagram placeholder: {title}</strong>
    <dl>
      <dt>Contents</dt>
      <dd>{contents}</dd>
      <dt>Purpose</dt>
      <dd>{purpose}</dd>
      <dt>Why a diagram</dt>
      <dd>{helps}</dd>
    </dl>
  </figure>
);

const KEYS_FILE = `# config/dev/external_service_keys/email.exs
config :my_app, :keys,
  email: [api_key: ""]   # blank: filled from Infisical as EMAIL_API_KEY`;

const PUSH_KEYS = `mix infisical.add_local_keys              # dev keys  -> Infisical "dev"
MIX_ENV=prod mix infisical.add_local_keys # prod keys -> Infisical "prod"`;

const OAUTH_KEYS = `# config/dev/external_service_keys/oauth.exs
config :my_app, :keys,
  oauth: [
    google: [client_id: "1234.apps.googleusercontent.com", client_secret: "..."],
    github: [client_id: "", client_secret: ""]   # blank: no GitHub button
  ]`;

const REQUIRE_2FA = `# config/prod.exs
config :my_app, require_2fa: true`;

const GENFILE_TAGS = `http_controller: {
  name: "InvoiceController",
  auth_tags: ["billing"],
  routes: [...]
}`;

const ACCESS_SQL = `-- Permissions
INSERT INTO access_tags (name, "desc", inserted_at, updated_at) VALUES
  ('billing', 'Create and edit invoices', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('reports', 'Read finance reports', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- A group that carries both
INSERT INTO access_groups (name, "desc", inserted_at, updated_at) VALUES
  ('finance_team', 'Finance staff', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
INSERT INTO group_tags (group_id, tag_id, inserted_at, updated_at) VALUES
  ('finance_team', 'billing', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  ('finance_team', 'reports', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Alice gets billing through the group; an outside auditor gets reports directly
INSERT INTO user_access (user_id, tag_id, group_id, inserted_at, updated_at) VALUES
  ('<alice_id>', 'billing', 'finance_team', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
INSERT INTO user_access (user_id, tag_id, inserted_at, updated_at) VALUES
  ('<auditor_id>', 'reports', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);`;

const API_ACCESS = `defmodule MyAppApi.InvoiceController do
  use MyAppApi, :controller
  plug MyAppApi.Plugs.RequireAccess, [:billing, :finance_team]`;

const SSE_ACCESS = `defmodule MyAppWeb.ReportLive.SSE do
  use Plug.Builder
  plug MyAppApi.Plugs.RequireAccess, [:reports, :finance_team]
  plug :mount`;

const COOKIES = `@access_cookie_defaults  [http_only: true, secure: true, same_site: "Strict", path: "/"]
@refresh_cookie_defaults [http_only: true, secure: true, same_site: "Strict", path: "/api/users"]`;

const SECURE_CMDS = `immutable -secure_genfile patient_record      # writes .secure_genfile_patient_record.ts
immutable -secure_gen .secure_genfile_patient_record.ts`;

const VAULT_ENV = `# Phoenix release
VAULT_ORIGIN=https://vault.example.com
VAULT_TOKEN_SEED=<32 bytes, base64>
VAULT_ENCRYPTION_KEY=<32 bytes, base64>

# vault server (apps/my_app_vault)
VAULT_ALLOWED_ORIGINS=https://app.example.com
VAULT_API_BASE=https://api.example.com/vault_api

# React UIs
VITE_VAULT_ORIGIN=https://vault.example.com`;

const VAULT_DNS = `; DNS: the vault gets its own host name
app.example.com    CNAME  my-app-ui.host.example.
api.example.com    CNAME  my-app-api.host.example.
vault.example.com  CNAME  my-app-vault.host.example.`;

const VAULT_BUILD = `cd apps/my_app_vault
VAULT_ALLOWED_ORIGINS=https://app.example.com \\
VAULT_API_BASE=https://api.example.com/vault_api \\
node server.mjs --build      # writes dist/index.html, dist/vault-widget.js, dist/_headers`;

const VAULT_HEADERS = `/*
  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src https://api.example.com; frame-ancestors https://app.example.com; base-uri 'none'; form-action 'none'
  Cache-Control: no-store
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Cross-Origin-Resource-Policy: same-origin`;

export const Security = () => (
  <div className="df-doc">
    <h2 className="df-subtitle">(what the stack generates, and why)</h2>
    <p>
      The Immutable Stack is designed to promote proper software engineering
      techniques by creating an easy-access, deterministic backbone to build
      off of.
    </p>
    <p>
      A generated Immutable Stack project is secured in layers, from the
      development machine to the browser. Secrets are kept out of local files
      with <Ext href={INFISICAL}>Infisical</Ext>. The server inherits{" "}
      <Ext href={PHOENIX}>Phoenix</Ext>'s protections, and each component can
      run in isolation with its own credentials. Accounts support passwords,{" "}
      <Wiki page="WebAuthn">passkeys</Wiki>, <Wiki page="OAuth">OAuth</Wiki> and{" "}
      <Wiki page="Multi-factor_authentication">two-factor authentication</Wiki>.
      Data access is granted through tags and groups. In the browser, sign-in
      tokens live only in{" "}
      <Mdn path="Web/HTTP/Cookies#restrict_access_to_cookies">
        HttpOnly cookies
      </Mdn>
      , and the most sensitive fields can be shown through an isolated vault.
    </p>
    <ul className="sec-toc">
      <li>
        <a href="#server">Server &amp; dev environment security</a>
      </li>
      <li>
        <a href="#isolation">Service isolation</a>
      </li>
      <li>
        <a href="#accounts">Account security</a>
      </li>
      <li>
        <a href="#access">Data access: tags &amp; groups</a>
      </li>
      <li>
        <a href="#browser">Browser security</a>
      </li>
    </ul>

    {/* ---------------- Infisical ---------------- */}
    <Section id="server" tone="cyan" title="Server & dev environment security">
      <Sub title="Added by this stack: secrets with Infisical">
        <p>
          Every app needs <Wiki page="Secret_(cryptography)">secrets</Wiki>:{" "}
          <Wiki page="API_key">API keys</Wiki>, database passwords,{" "}
          <Wiki page="OAuth">OAuth</Wiki> client secrets. The usual habit is a{" "}
          <Ext href="https://12factor.net/config">.env file</Ext> on every
          developer's laptop, which leaks easily (a stray{" "}
          <Wiki page="Git">git</Wiki> commit, a shared zip, a backup) and drifts
          out of sync between people.
        </p>
        <Why>
          secrets live in one access-controlled, audited place instead of being
          copied into files on every machine.
        </Why>

        <Sub title="How keys are pulled">
          <p>
            Generated projects include an <Ext href={INFISICAL}>Infisical</Ext>{" "}
            client written in <Ext href={ELIXIR}>Elixir</Ext> (an Elixir{" "}
            <Hex path="elixir/Config.Provider.html">Config.Provider</Hex>). Key
            and connection files under <code>config/&lt;env&gt;/</code> list the
            names your app needs; values left blank are pulled from Infisical at
            compile time instead of being stored locally in files or the
            environment.
          </p>
          <CodeBlock lang="elixir" code={KEYS_FILE} />
          <p className="df-caption">
            <em>
              The file documents <strong>what</strong> the app needs. Infisical
              holds <strong>the value</strong>, named{" "}
              <code>&lt;GROUP&gt;_&lt;KEY&gt;</code>.
            </em>
          </p>
          <ul>
            <li>
              <strong>Dev:</strong> a browser login, so no machine token has to
              sit on your laptop.
            </li>
            <li>
              <strong>Servers:</strong>{" "}
              <Ext href="https://infisical.com/docs/documentation/platform/identities/universal-auth">
                universal auth
              </Ext>{" "}
              (<code>INFISICAL_CLIENT_ID</code>,{" "}
              <code>INFISICAL_CLIENT_SECRET</code>,{" "}
              <code>INFISICAL_PROJECT_ID</code>) injected by the host.
            </li>
          </ul>
        </Sub>

        <Sub title="Works without Infisical too">
          <p>
            Infisical is optional. A value written in a config file always wins,
            and outside production a blank value falls back to an{" "}
            <Wiki page="Environment_variable">environment variable</Wiki> of the
            same name (e.g. <code>EMAIL_API_KEY</code>). In production that env
            fallback is off by default (<code>allow_env_keys: false</code>), so
            a key can't silently come from the wrong place.
          </p>
          <Why>
            you can start with plain config files and adopt Infisical later
            without changing application code.
          </Why>
        </Sub>

        <Sub title="Moving existing keys in">
          <p>
            A generated <Ext href="https://hexdocs.pm/mix/Mix.html">mix</Ext>{" "}
            task reads the keys already in your config files and pushes them to
            your Infisical project. It skips keys that match, adds missing ones,
            asks before overwriting a different value, and never prints values.
          </p>
          <CodeBlock lang="bash" code={PUSH_KEYS} />
        </Sub>

        <Sub title="Cost and hosting">
          <p>
            Infisical has a generous{" "}
            <Ext href="https://infisical.com/pricing">free tier</Ext> that is
            enough to get started. As needs grow you can move to a paid cloud
            plan or{" "}
            <Ext href="https://infisical.com/docs/self-hosting/overview">
              self-host
            </Ext>{" "}
            it (it is{" "}
            <Ext href="https://github.com/Infisical/infisical">open source</Ext>
            ); the client follows <code>INFISICAL_API_URL</code>, so switching
            is a single setting.
          </p>
        </Sub>

        <Diagram
          title="Where a key's value comes from"
          contents={
            <>
              A config file entry flowing through three checks: value in file →
              Infisical (<code>GROUP_KEY</code>) → env var (dev only), ending at
              the running app.
            </>
          }
          purpose="Show the order of precedence and that production never falls back to env vars."
          helps="Precedence rules are easy to misread in prose; a left-to-right flow makes the 'first non-blank wins' rule obvious."
        />
      </Sub>

      <Sub title="Inherited from Phoenix">
        <p>
          These protections come from <Ext href={PHOENIX}>Phoenix</Ext> and{" "}
          <Ext href="https://hexdocs.pm/plug/">Plug</Ext>.
        </p>
        <ul>
          <li>
            <Wiki page="Cross-origin_resource_sharing">CORS</Wiki> via{" "}
            <Hex path="cors_plug/">cors_plug</Hex>, with exact origins (never{" "}
            <code>*</code>) so cookies can be sent safely.
          </li>
          <li>
            <Wiki page="Cross-site_request_forgery">CSRF</Wiki> protection:{" "}
            <Hex path="plug/Plug.CSRFProtection.html">Plug.CSRFProtection</Hex>.
          </li>
          <li>
            Secure browser headers:{" "}
            <Hex path="phoenix/Phoenix.Controller.html#put_secure_browser_headers/2">
              put_secure_browser_headers
            </Hex>
            .
          </li>
          <li>
            <Wiki page="HTTPS">HTTPS</Wiki> redirect and{" "}
            <Wiki page="HTTP_Strict_Transport_Security">HSTS</Wiki>:{" "}
            <Hex path="plug/Plug.SSL.html">force_ssl / Plug.SSL</Hex>.
          </li>
          <li>
            Signed and encrypted session cookies:{" "}
            <Hex path="plug/Plug.Session.COOKIE.html">Plug.Session.COOKIE</Hex>.
          </li>
          <li>
            <Wiki page="SQL_injection">SQL injection</Wiki> protection through
            parameterised <Hex path="ecto/Ecto.Query.html">Ecto queries</Hex>.
          </li>
          <li>
            Output escaping against <Wiki page="Cross-site_scripting">XSS</Wiki>{" "}
            in <Hex path="phoenix_html/">Phoenix.HTML</Hex> (and in{" "}
            <Ext href={REACT}>React</Ext> on the front end).
          </li>
        </ul>
        <p>
          See the Phoenix <Ext href={`${PHX}security.html`}>security guide</Ext>{" "}
          for details.
        </p>
      </Sub>
    </Section>

    {/* ---------------- Isolation ---------------- */}
    <Section id="isolation" tone="violet" title="Service isolation">
      <p>
        <Wiki page="Isolation_(computer_science)">Isolation</Wiki> limits how
        far a single bug, leak or compromised service can reach. The stack is
        built as a Phoenix{" "}
        <Ext href="https://elixir-lang.org/getting-started/mix-otp/dependencies-and-umbrella-projects.html">
          umbrella
        </Ext>
        , and each component can be released and run on its own.
      </p>
      <Why>
        a component only holds the code and credentials it needs, which applies
        the{" "}
        <Wiki page="Principle_of_least_privilege">
          principle of least privilege
        </Wiki>{" "}
        to your services.
      </Why>

      <Sub title="Separate OTP apps">
        <p>
          APIs (<code>-add_api</code>), databases (<code>-add_db</code>),
          workers (<code>-add_worker</code>) and mobile apps are their own{" "}
          <Hex path="elixir/Application.html">OTP applications</Hex>. A worker
          addresses its queue by id, so when released alone it does not carry
          the queue app's code.
        </p>
      </Sub>

      <Sub title="A database per component">
        <p>
          Each database added with <code>-add_db</code> has its own Repo and its
          own connection group (host, user, password, name, TLS CA). Databases
          stay separate even on one server: no cross-database joins or foreign
          keys. Production connections use{" "}
          <Wiki page="Transport_Layer_Security">TLS</Wiki> by default.
        </p>
      </Sub>

      <Sub title="Per-component releases">
        <p>
          <Hex path="mix/Mix.Tasks.Release.html">mix release</Hex> builds one
          release per component. A release only requires{" "}
          <code>DATABASE_URL</code> if it holds a Repo, and{" "}
          <code>SECRET_KEY_BASE</code> if it holds a web endpoint, so secrets
          are not handed to services that don't use them. Endpoints start only
          with <code>PHX_SERVER</code>.
        </p>
      </Sub>

      <Sub title="Isolated Docker compose">
        <p>
          The isolated{" "}
          <Ext href="https://docs.docker.com/compose/">Docker Compose</Ext> file
          runs each component in its own container with its own Postgres service
          and volume, plus a one-shot migration service that runs before the
          components start.
        </p>
      </Sub>

      <Diagram
        title="Umbrella to isolated releases"
        contents="The umbrella on the left; arrows to separate release boxes (web, api, worker, db), each showing only the secrets and database it holds."
        purpose="Show which credentials each running service actually receives."
        helps="Least privilege is about what is absent; side-by-side boxes make the missing secrets visible."
      />
    </Section>

    {/* ---------------- Accounts ---------------- */}
    <Section id="accounts" tone="green" title="Account security">
      <p>
        <code>immutable -add_auth</code> generates a full account system. Each
        part below is a building block you can enable or require.
      </p>

      <Sub title="Ways to sign in">
        <ul>
          <li>
            <strong>Email &amp; password</strong>, hashed with{" "}
            <Wiki page="PBKDF2">PBKDF2</Wiki> (210,000 rounds, via{" "}
            <Hex path="pbkdf2_elixir/">pbkdf2_elixir</Hex>) and checked in
            constant time against{" "}
            <Wiki page="Timing_attack">timing attacks</Wiki>.
          </li>
          <li>
            <strong>Passkeys</strong> (<Wiki page="WebAuthn">WebAuthn</Wiki>)
            via <Hex path="ithibati/">ithibati</Hex>: no shared secret to steal
            and resistant to <Wiki page="Phishing">phishing</Wiki>.
          </li>
          <li>
            <strong>OAuth sign-in</strong> with Google, GitHub, Microsoft,
            Discord, LinkedIn, X and Facebook (below).
          </li>
        </ul>
      </Sub>

      <Sub title="Two-factor authentication">
        <p>
          Accounts can add{" "}
          <Wiki page="Multi-factor_authentication">a second factor</Wiki>: an
          authenticator app (
          <Wiki page="Time-based_one-time_password">TOTP</Wiki>, via{" "}
          <Hex path="nimble_totp/">nimble_totp</Hex>) or emailed sign-in codes.
          Two-factor can be required on a single account, or for every account
          with one setting:
        </p>
        <CodeBlock lang="elixir" code={REQUIRE_2FA} />
        <p className="df-caption">
          <em>
            With it on, every sign-in asks for a second factor and new or
            changed emails must be verified.
          </em>
        </p>
      </Sub>

      <Sub title="Recovery">
        <ul>
          <li>One-time recovery codes, with a count of how many remain.</li>
          <li>Email password reset with single-use tokens.</li>
          <li>
            An account-recovery flow, and "sign out everywhere" from the
            sessions list.
          </li>
        </ul>
        <Why>
          a lost phone or password doesn't mean a lost account, and a stolen
          session can be cut off.
        </Why>
      </Sub>

      <Sub title="OAuth: included, off until you add keys">
        <p>
          The <Wiki page="OAuth">OAuth</Wiki> sign-in code for every provider is
          already generated. To turn a provider on, add its client ID and
          secret; its button appears once both are set.
        </p>
        <CodeBlock lang="elixir" code={OAUTH_KEYS} />
        <p className="df-caption">
          <em>
            Callback URL:{" "}
            <code>&lt;your host&gt;/oauth/&lt;provider&gt;/callback</code>.
            These keys can live in Infisical like any other.
          </em>
        </p>
      </Sub>

      <Diagram
        title="Sign-in paths"
        contents="Three entry points (password, passkey, OAuth) merging into an optional second-factor step (TOTP or email code), then a session; a side branch shows recovery codes and password reset."
        purpose="Show every way into an account and where two-factor sits."
        helps="Readers can see at a glance that each path converges on the same second-factor gate."
      />
    </Section>

    {/* ---------------- Access ---------------- */}
    <Section id="access" tone="rose" title="Data access: tags & groups">
      <p>
        Access is <Wiki page="Role-based_access_control">role-based</Wiki>. A{" "}
        <strong>tag</strong> names a permission (<code>billing</code>,{" "}
        <code>admin</code>). A user gets a tag directly, or through a{" "}
        <strong>group</strong> that carries it. A group grant only counts if the
        group actually holds that tag.
      </p>
      <Why>
        permissions are declared next to the code they protect, and checked by
        one shared function.
      </Why>

      <Sub title="In a genfile">
        <p>
          Add <code>auth_tags</code> to a controller (or live endpoint):
        </p>
        <CodeBlock lang="ts" code={GENFILE_TAGS} />
      </Sub>

      <Sub title="Creating tags and groups">
        <p>Tags, groups and grants are plain rows in the auth database:</p>
        <CodeBlock lang="sql" code={ACCESS_SQL} />
      </Sub>

      <Sub title="At the API">
        <CodeBlock lang="elixir" code={API_ACCESS} />
        <p className="df-caption">
          <em>
            Lets in anyone with the <code>billing</code> tag or in the{" "}
            <code>finance_team</code> group. Tag and group names never collide,
            so one list can mix both.
          </em>
        </p>
      </Sub>

      <Sub
        title={
          <>
            At a live (<Wiki page="Server-sent_events">SSE</Wiki>) endpoint
          </>
        }
      >
        <CodeBlock lang="elixir" code={SSE_ACCESS} />
        <p className="df-caption">
          <em>
            The same plug in a{" "}
            <Hex path="plug/Plug.Builder.html">Plug.Builder</Hex> pipeline: it
            runs before <code>:mount</code> starts streaming. Lets in the
            auditor (<code>reports</code> tag) and Alice (
            <code>finance_team</code> group).
          </em>
        </p>
        <p className="df-caption">
          <em>
            No user: <code>401</code>. A user without a matching tag or group:{" "}
            <code>403</code>.
          </em>
        </p>
      </Sub>

      <Diagram
        title="How a request is granted"
        contents="User → UserAccess (tag or group) → GroupTag → RequireAccess plug → controller; red exits for 401 and 403."
        purpose="Show the two routes to a grant and where a request is stopped."
        helps="The direct-vs-group path is a small graph; drawing it beats describing joins."
      />
    </Section>

    {/* ---------------- Browser ---------------- */}
    <Section id="browser" tone="cyan" title="Browser security">
      <p>
        The browser is the least trusted part of any app: it runs third-party
        scripts, extensions and whatever an{" "}
        <Wiki page="Cross-site_scripting">XSS</Wiki> bug lets in. The goal is to
        leave nothing there worth stealing.
      </p>

      <Sub title="A. Standard security: cookie-only tokens">
        <p>
          Sign-in uses <Ext href={PASETO}>PASETO</Ext> tokens (
          <code>v4.public</code>, <Wiki page="EdDSA">Ed25519</Wiki>-signed), a
          safer alternative to <Wiki page="JSON_Web_Token">JWT</Wiki> with no
          algorithm choices to get wrong. They are built with Erlang's own{" "}
          <Ext href="https://www.erlang.org/doc/apps/crypto/crypto.html">
            :crypto
          </Ext>{" "}
          and checked against the official test vectors.
        </p>
        <ul>
          <li>
            <strong>Cookies only.</strong> Tokens travel in{" "}
            <Mdn path="Web/HTTP/Cookies#restrict_access_to_cookies">
              HttpOnly, Secure
            </Mdn>
            ,{" "}
            <Mdn path="Web/HTTP/Headers/Set-Cookie#samesitesamesite-value">
              SameSite=Strict
            </Mdn>{" "}
            cookies.
          </li>
          <li>
            <strong>No auth data in JavaScript.</strong> Nothing in JSON
            responses, <Ext href={REDUX}>Redux</Ext> state,{" "}
            <Mdn path="Web/API/Window/localStorage">localStorage</Mdn>, sockets
            or URLs. Tests check this.
          </li>
          <li>
            <strong>Short-lived access.</strong> The access token lasts 15
            minutes; the refresh cookie is scoped to <code>/api/users</code>.
          </li>
          <li>
            <strong>Rotation with reuse detection.</strong> Every refresh issues
            a new token. Reusing an old one revokes that whole sign-in family.
          </li>
        </ul>
        <CodeBlock lang="elixir" code={COOKIES} />
        <Why>
          an XSS bug can't read a token that scripts never see, and a stolen
          refresh token stops working the first time either party uses it.
        </Why>
        <Diagram
          title="Token lifecycle"
          contents="Timeline: sign in → access cookie (15 min) → refresh → new pair; a second lane shows an old refresh token being replayed and the family being revoked."
          purpose="Explain rotation and reuse detection."
          helps="Rotation is a sequence over time; a timeline shows it far more clearly than text."
        />
      </Sub>

      <Sub title="B. Secure data renders: the vault">
        <div className="sec-warning">
          <strong>Use only for maximum-security data</strong> such as financial
          records or <Wiki page="Protected_health_information">PHI</Wiki>. It
          adds server load (a token per reveal, step-up checks, audit writes),
          front-end complexity (an iframe on a second origin), and requires a
          more advanced <Wiki page="Subdomain">subdomain</Wiki> setup. Normal
          data doesn't need it.
        </div>
        <Sub title="Secure genfiles and commands">
          <p>Secure entities have their own genfile and generator:</p>
          <CodeBlock lang="bash" code={SECURE_CMDS} />
          <p>
            <code>auth_tags</code> are required in a secure genfile. These
            commands are deliberately{" "}
            <strong>not picked up by the MCP server</strong>, so AI agents won't
            gravitate towards generating or changing vault entities. Run them
            yourself.
          </p>
        </Sub>

        <p>
          Some fields should never be visible to the main app's JavaScript, even
          after sign-in. The vault keeps those values out of{" "}
          <Ext href={REACT}>React</Ext> entirely.
        </p>

        <Sub title="Encrypted at rest">
          <p>
            Vault fields are stored with{" "}
            <Wiki page="Galois/Counter_Mode">AES-256-GCM</Wiki> and a fresh
            random <Wiki page="Initialization_vector">IV</Wiki> per value. The
            Ecto type is marked <code>redact: true</code> so values never appear
            in logs or inspect output.
          </p>
        </Sub>

        <Sub title="Signed, single-use vault tokens">
          <p>
            To reveal or write a field, the app asks the API for a vault token.
            It is a PASETO token signed with its own{" "}
            <Wiki page="Public-key_cryptography">asymmetric</Wiki> Ed25519 key
            (separate from the sign-in key), valid for 30 seconds, and usable
            once. It names exactly one record, field and action. Minting it
            requires the genfile's <code>auth_tags</code>, is rate-limited per
            user, and is audit-logged. Revealing also needs a step-up check
            (password or passkey).
          </p>
          <Why>
            a leaked vault token is worth one field, once, for half a minute.
          </Why>
        </Sub>

        <Sub title="Iframe on its own origin">
          <p>
            The value is fetched and shown by a small page served from a
            separate subdomain (e.g. <code>vault.example.com</code>), embedded
            as an <Mdn path="Web/HTML/Element/iframe">iframe</Mdn>. The
            browser's <Wiki page="Same-origin_policy">same-origin policy</Wiki>{" "}
            stops the main app's scripts from reaching into it. The vault server
            sets a strict <Mdn path="Web/HTTP/CSP">CSP</Mdn>,{" "}
            <Mdn path="Web/HTTP/Headers/Content-Security-Policy/frame-ancestors">
              frame-ancestors
            </Mdn>{" "}
            (only your app may embed it) and <code>no-store</code> caching.
          </p>
          <Why>
            even an XSS bug or a compromised npm package in the main app runs on
            the wrong origin to read the data.
          </Why>
        </Sub>

        <Sub title="Web component with a closed shadow root">
          <p>
            Inside the iframe the value is drawn by a{" "}
            <Mdn path="Web/API/Web_components">web component</Mdn> into a{" "}
            <Mdn path="Web/API/Element/attachShadow#mode">closed</Mdn>{" "}
            <Mdn path="Web/API/Web_components/Using_shadow_DOM">shadow DOM</Mdn>
            . A closed shadow root returns <code>null</code> from{" "}
            <code>element.shadowRoot</code>, so other scripts can't walk into
            it, and its styles are sealed off from the page.
          </p>
          <Why>
            a second wall inside the iframe: the decrypted value lives only in
            that shadow tree, never in React state, Redux, cookies or storage.
          </Why>
        </Sub>

        <Diagram
          title="Vault reveal sequence"
          contents={
            <>
              Sequence diagram: React VaultPanel → API{" "}
              <code>POST /:id/vault_token</code> (RequireAccess, rate limit,
              audit, step-up) → token to iframe on{" "}
              <code>vault.example.com</code> → <code>/vault_api/reveal</code> →
              decrypt → closed shadow root. Shade the two origins differently.
            </>
          }
          purpose="Show where the plaintext exists and, just as important, where it never goes."
          helps="The security comes from boundaries between origins; a sequence with shaded origin lanes makes those boundaries visible."
        />

        <Sub title="Setting it up">
          <ol className="sec-steps">
            <li>
              Add auth if you haven't: <code>immutable -add_auth</code>.
            </li>
            <li>
              Create a secure genfile with{" "}
              <code>immutable -secure_genfile &lt;name&gt;</code>; set its
              fields, <code>auth_tags</code> and validation.
            </li>
            <li>
              Generate from the umbrella root:{" "}
              <code>immutable -secure_gen .secure_genfile_&lt;name&gt;.ts</code>
              .
            </li>
            <li>
              Import the generated <code>&lt;Kind&gt;VaultPanel</code> where you
              need it (it isn't added to <code>App.tsx</code> for you).
            </li>
            <li>
              Dev: run <code>node apps/&lt;app&gt;_vault/server.mjs</code>{" "}
              (serves <code>http://localhost:4100</code>).
            </li>
            <li>
              Prod: build with <code>node server.mjs --build</code>, serve it
              from its own subdomain (point a{" "}
              <Wiki page="CNAME_record">DNS record</Wiki> such as{" "}
              <code>vault.example.com</code> at it, with{" "}
              <Wiki page="HTTPS">HTTPS</Wiki>), never from the app's origin.
            </li>
            <li>Set the environment:</li>
          </ol>
          <CodeBlock lang="bash" code={VAULT_ENV} />
          <p className="df-caption">
            <em>
              Generate the keys with a{" "}
              <Wiki page="Cryptographically_secure_pseudorandom_number_generator">
                CSPRNG
              </Wiki>
              , e.g. <code>openssl rand -base64 32</code>. CORS on the API
              follows <code>VAULT_ORIGIN</code>.
            </em>
          </p>
        </Sub>

        <Sub title="Subdomain setup">
          <p>
            The vault only protects anything if it runs on a different{" "}
            <Wiki page="Same-origin_policy">origin</Wiki> from your app, so it
            needs its own host name. A typical layout uses three:
          </p>
          <ul>
            <li>
              <code>app.example.com</code>: the React UI.
            </li>
            <li>
              <code>api.example.com</code>: the Phoenix API, which also serves{" "}
              <code>/vault_api</code>.
            </li>
            <li>
              <code>vault.example.com</code>: the vault page, nothing else.
            </li>
          </ul>
          <CodeBlock lang="bash" code={VAULT_DNS} />
          <p className="df-caption">
            <em>
              Point each name at its host with a{" "}
              <Wiki page="CNAME_record">CNAME</Wiki> (or{" "}
              <Wiki page="List_of_DNS_record_types">A record</Wiki>) and give
              each one a{" "}
              <Wiki page="Public_key_certificate">TLS certificate</Wiki>, e.g.
              from <Ext href="https://letsencrypt.org/">Let's Encrypt</Ext>.
            </em>
          </p>
          <p>
            Never serve the vault from a path on the app's host (
            <code>app.example.com/vault</code>): same host means same origin,
            and the main app's scripts could read the iframe. Avoid sharing it
            with any host that runs other code.
          </p>
          <p>
            The vault page is static, so it can be hosted anywhere that serves
            files: a <Wiki page="Content_delivery_network">CDN</Wiki>,{" "}
            <Ext href="https://docs.netlify.com/routing/headers/">Netlify</Ext>,{" "}
            <Ext href="https://developers.cloudflare.com/pages/configuration/headers/">
              Cloudflare Pages
            </Ext>
            , or <Ext href="https://nginx.org/">nginx</Ext>. Build it with your
            real origins:
          </p>
          <CodeBlock lang="bash" code={VAULT_BUILD} />
        </Sub>

        <Sub title="Header configuration">
          <p>
            <code>--build</code> writes the headers into{" "}
            <code>dist/_headers</code>, the format Netlify and Cloudflare Pages
            read directly. On any other host (nginx, a load balancer, a CDN
            rule), set the same headers yourself. The dev server (
            <code>node server.mjs</code>) already sends them.
          </p>
          <CodeBlock lang="bash" code={VAULT_HEADERS} />
          <table className="df-table">
            <thead>
              <tr>
                <th>Header</th>
                <th>What it does here</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <Mdn path="Web/HTTP/CSP">CSP</Mdn>{" "}
                  <code>default-src 'none'</code>,{" "}
                  <code>script-src 'self'</code>
                </td>
                <td>
                  Only the vault's own script can run; nothing is loaded from
                  anywhere else.
                </td>
              </tr>
              <tr>
                <td>
                  <Mdn path="Web/HTTP/Headers/Content-Security-Policy/connect-src">
                    connect-src
                  </Mdn>
                </td>
                <td>
                  The page can only call your API's origin, so a value can't be
                  sent anywhere else.
                </td>
              </tr>
              <tr>
                <td>
                  <Mdn path="Web/HTTP/Headers/Content-Security-Policy/frame-ancestors">
                    frame-ancestors
                  </Mdn>
                </td>
                <td>
                  Only your app's origins may embed the vault, which blocks{" "}
                  <Wiki page="Clickjacking">clickjacking</Wiki> from other
                  sites.
                </td>
              </tr>
              <tr>
                <td>
                  <code>base-uri 'none'</code>, <code>form-action 'none'</code>
                </td>
                <td>No base-URL tricks and no form posts out of the page.</td>
              </tr>
              <tr>
                <td>
                  <Mdn path="Web/HTTP/Headers/Cache-Control">
                    Cache-Control: no-store
                  </Mdn>
                </td>
                <td>Browsers and proxies keep no copy.</td>
              </tr>
              <tr>
                <td>
                  <Mdn path="Web/HTTP/Headers/X-Content-Type-Options">
                    X-Content-Type-Options: nosniff
                  </Mdn>
                </td>
                <td>Files are only run as the type the server declares.</td>
              </tr>
              <tr>
                <td>
                  <Mdn path="Web/HTTP/Headers/Referrer-Policy">
                    Referrer-Policy: no-referrer
                  </Mdn>
                </td>
                <td>Vault URLs are never leaked to other sites.</td>
              </tr>
              <tr>
                <td>
                  <Mdn path="Web/HTTP/Headers/Cross-Origin-Resource-Policy">
                    Cross-Origin-Resource-Policy
                  </Mdn>
                </td>
                <td>
                  Other origins can't load the vault's files as resources.
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            On the API side, set <code>VAULT_ORIGIN</code> on the Phoenix
            release: <Hex path="cors_plug/">CORS</Hex> for{" "}
            <code>/vault_api</code> follows it, so only the vault origin can
            call those endpoints from a browser. The React UIs use{" "}
            <code>VITE_VAULT_ORIGIN</code> to embed the iframe, and only accept{" "}
            <Mdn path="Web/API/Window/postMessage">postMessage</Mdn> replies
            from that origin.
          </p>
        </Sub>
      </Sub>
    </Section>
  </div>
);
