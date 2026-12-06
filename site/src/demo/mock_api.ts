/**
 * Demo-only stand-in for the network: answers every auth request with sample data, so all the
 * auth menus open and work without calling a server. Nothing here leaves the page.
 *
 * @module demo/mock_api
 * @example
 * ```ts
 * import { mockResponse } from "./mock_api";
 * const body = await mockResponse("api/users/security", { method: "GET" });
 * ```
 */

const DEMO_USER = {
    id: "demo-user-0001",
    email: "demo@immutablestack.dev",
    confirmed_at: "2026-11-01T12:00:00Z",
    access_tags: [{ role: "owner" }],
    accounts: [
      {
        id: "demo-account-0001",
        name: "Demo Workspace",
        parent_account_id: null,
        owner_id: "demo-user-0001",
        master_account: null,
        parent_accounts: [],
        access_tags: [],
        inserted_at: "2026-11-01T12:00:00Z",
        updated_at: "2026-11-01T12:00:00Z",
      },
    ],
    inserted_at: "2026-11-01T12:00:00Z",
    updated_at: "2026-12-01T12:00:00Z",
  },
  DEMO_TOKEN = "demo-token-not-real",
  PROVIDERS = [
    { name: "google", label: "Google" },
    { name: "github", label: "GitHub" },
    { name: "microsoft", label: "Microsoft" },
    { name: "discord", label: "Discord" },
    { name: "linkedin", label: "LinkedIn" },
    { name: "x", label: "X" },
    { name: "facebook", label: "Facebook" },
  ],
  SECURITY = {
    two_factor_enabled: true,
    methods: ["totp"],
    totp_enabled: true,
    email_otp_enabled: false,
    email_available: true,
    required_by_server: false,
    has_password: true,
    recovery_codes_remaining: 7,
  },
  PASSKEYS = [
    {
      id: "pk-1",
      label: "MacBook Touch ID",
      last_used_at: "2026-12-05T18:20:00Z",
      inserted_at: "2026-11-02T10:00:00Z",
    },
    { id: "pk-2", label: "YubiKey 5C", last_used_at: null, inserted_at: "2026-11-20T09:00:00Z" },
  ],
  OAUTH_ACCOUNTS = [
    {
      id: "oa-1",
      provider: "github",
      provider_email: "demo@users.noreply.github.com",
      inserted_at: "2026-11-03T08:00:00Z",
    },
  ],
  INVITATIONS = [
    {
      id: "inv-1",
      email: "teammate@example.com",
      note: "Design review",
      expires_at: "2026-12-20T00:00:00Z",
    },
    { id: "inv-2", email: null, note: "Open link", expires_at: "2026-12-14T00:00:00Z" },
  ],
  RECOVERY_CODES = ["7F3K-9QX2", "M4PZ-T8LW", "C2VN-6HRA", "QJ5D-1YBE", "W9GS-K3NU", "H6TE-2MCF"];

const signedIn = () => ({ data: DEMO_USER, token: DEMO_TOKEN });

// An email containing "2fa" signs in through the second-factor screen
const logIn = (body: any) => {
  const { user } = body || {},
    email = user?.email || "";
  return email.includes("2fa")
    ? { two_factor: { challenge: "demo-challenge", methods: ["totp", "email"] } }
    : signedIn();
};

const bodyOf = (options: RequestInit = {}) => {
  const { body } = options;
  try {
    return body ? JSON.parse(body as string) : {};
  } catch {
    return {};
  }
};

// One line per route: "METHOD path" -> response body
const answer = (key: string, body: any) => {
  switch (true) {
    case key === "GET api/users/settings":
      return signedIn();
    case key === "POST api/users/log_in":
      return logIn(body);
    case key.startsWith("POST api/users/log_in/two_factor/email"):
      return { status: "sent" };
    case key.startsWith("POST api/users/log_in/two_factor"):
      return signedIn();
    case key === "POST api/users/register":
      return signedIn();
    case key === "DELETE api/users/log_out":
      return { count: 1 };
    case key === "GET api/oauth/providers":
      return { data: PROVIDERS };
    case key === "GET api/users/security":
      return { data: SECURITY };
    case key.startsWith("PUT api/users/security") || key.startsWith("DELETE api/users/security"):
      return { data: SECURITY };
    case key === "POST api/users/security/totp":
      return {
        secret: "JBSWY3DPEHPK3PXP",
        uri: "otpauth://totp/ImmutableStack:demo?secret=JBSWY3DPEHPK3PXP&issuer=ImmutableStack",
      };
    case key === "POST api/users/email":
      return { status: "verify", email: body.email };
    case key === "PUT api/users/email":
      return { status: "changed", email: body.email };
    case key === "GET api/users/oauth":
      return { data: OAUTH_ACCOUNTS };
    case key === "POST api/users/oauth/link":
      return { token: "demo-link-token" };
    case key === "GET api/users/passkeys":
      return { data: PASSKEYS };
    case key === "GET api/users/recovery_codes":
      return { remaining: SECURITY.recovery_codes_remaining };
    case key === "POST api/users/recovery_codes":
      return { recovery_codes: RECOVERY_CODES };
    case key === "GET api/invitations":
      return { data: INVITATIONS };
    case key === "POST api/invitations":
      return {
        data: {
          id: "inv-new",
          email: body.email || null,
          note: body.note || null,
          expires_at: "2026-12-31T00:00:00Z",
          token: "demo-invite",
        },
      };
    case key === "POST auth/registration/challenge" || key === "POST auth/authentication/challenge":
      return { challenge: "demo" };
    case key === "POST auth/registration":
      return body.label ? { data: PASSKEYS[0] } : { ...signedIn(), recovery_codes: RECOVERY_CODES };
    case key === "POST auth/authentication" || key === "POST auth/recovery":
      return signedIn();
    default:
      return { status: "ok", data: [] };
  }
};

const hasDemoSession = () => {
  try {
    return !!localStorage.getItem("immutable_auth_token");
  } catch {
    return false;
  }
};

// Signed out, the current-user check fails like the real 401 so the page loads signed out
const unauthorized = (key: string) => key === "GET api/users/settings" && !hasDemoSession();

// Resolves after a short pause so loading states still show
export const mockResponse = (route: string, options: RequestInit = {}) => {
  const method = (options.method || "GET").toUpperCase(),
    path = route.replace(/^\/+/, "").split("?")[0],
    key = `${method} ${path}`;
  return new Promise((resolve, reject) =>
    setTimeout(
      () =>
        unauthorized(key)
          ? reject(Object.assign(new Error("Not signed in"), { status: 401 }))
          : resolve(answer(key, bodyOf(options))),
      250,
    ),
  );
};

export { DEMO_USER, DEMO_TOKEN };
