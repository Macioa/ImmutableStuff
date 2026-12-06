/**
 * Requests for the signed-in user's account: email changes, connected OAuth accounts, two-factor
 * security, passwords, sessions and the second step of a password sign-in.
 *
 * @module requests/Account
 * @example
 * ```ts
 * import { getSecurity, listOAuthAccounts } from "@requests/Account";
 * const security = await getSecurity();
 * ```
 */
import type { Dispatch } from "redux";
import { api, signedIn } from "./Passkeys";

type TwoFactorMethod = "totp" | "email";

type Security = {
  two_factor_enabled: boolean;
  methods: TwoFactorMethod[];
  totp_enabled: boolean;
  email_otp_enabled: boolean;
  email_available: boolean;
  // The server's require_2fa: email codes count as on and the requirement is locked
  required_by_server: boolean;
  has_password: boolean;
  recovery_codes_remaining: number;
};

// A password sign-in that still needs a second factor answers with a challenge instead of a token.
// verify_email: under require_2fa a new or unverified email is confirmed with an emailed code first.
type TwoFactorChallenge = {
  challenge: string;
  methods: TwoFactorMethod[];
  verify_email?: boolean;
};

const security = (res: { data: Security }) => res.data;

// ** Account security (signed in) **
const getSecurity = (): Promise<Security> => api("users/security").then(security);
const setTwoFactorRequired = (enabled: boolean): Promise<Security> =>
  api("users/security", "PUT", { two_factor_enabled: enabled }).then(security);

const newTotpSecret = (): Promise<{ secret: string; uri: string }> =>
  api("users/security/totp", "POST");
const enableTotp = (secret: string, code: string): Promise<Security> =>
  api("users/security/totp", "PUT", { secret, code }).then(security);
const disableTotp = (): Promise<Security> => api("users/security/totp", "DELETE").then(security);

const sendEmailSetupCode = () => api("users/security/email", "POST");
const enableEmailCodes = (code: string): Promise<Security> =>
  api("users/security/email", "PUT", { code }).then(security);
const disableEmailCodes = (): Promise<Security> =>
  api("users/security/email", "DELETE").then(security);

const changePassword = (attrs: {
  current_password?: string;
  password: string;
  password_confirmation: string;
}) => api("users/password", "PUT", attrs);

const signOutEverywhere = () => api("users/sessions", "DELETE");

// ** Signed out **
const passwordSignIn = (
  credentials: { email: string; password: string },
  dispatch: Dispatch,
): Promise<{ two_factor?: TwoFactorChallenge }> =>
  api("users/log_in", "POST", { user: credentials }).then((res) =>
    res.two_factor ? res : signedIn(dispatch)(res),
  );

const sendSignInEmailCode = (challenge: string) =>
  api("users/log_in/two_factor/email", "POST", { challenge });
const completeTwoFactor = (
  challenge: string,
  method: TwoFactorMethod,
  code: string,
  dispatch: Dispatch,
) => api("users/log_in/two_factor", "POST", { challenge, method, code }).then(signedIn(dispatch));

const requestPasswordReset = (email: string) => api("users/reset_password", "POST", { email });
const resetPassword = (token: string, password: string, password_confirmation: string) =>
  api(`users/reset_password/${token}`, "PUT", {
    password,
    password_confirmation,
  });
// ** Email (signed in) **
// "verify" means a code went to the new email (require_2fa); "changed" means it is saved.
type EmailChange = { status: "changed" | "verify"; email: string };
const requestEmailChange = (email: string): Promise<EmailChange> =>
  api("users/email", "POST", { email });
const confirmEmailChange = (email: string, code: string): Promise<EmailChange> =>
  api("users/email", "PUT", { email, code });

// ** OAuth accounts (signed in) **
type OAuthAccount = {
  id: string;
  provider: string;
  provider_email: string | null;
  inserted_at: string;
};
const listOAuthAccounts = (): Promise<OAuthAccount[]> => api("users/oauth").then((res) => res.data);
const unlinkOAuthAccount = (id: string) => api(`users/oauth/${id}`, "DELETE");
// Passed to the OAuth popup so the provider account links to this user
const oauthLinkToken = (): Promise<string> =>
  api("users/oauth/link", "POST").then((res) => res.token);

// ** OAuth sign-up: choose the account's email before it is created **
const sendOAuthSignupCode = (pending: string, email: string) =>
  api("oauth/signup/code", "POST", { pending, email });
const completeOAuthSignup =
  (pending: string, email: string, code?: string) => (dispatch: Dispatch) =>
    api("oauth/signup", "POST", { pending, email, code }).then(signedIn(dispatch));

// From the ?confirm=<token> link in the confirmation email
const confirmAccount = (token: string) => api(`users/confirm/${token}`, "POST");

export {
  completeOAuthSignup,
  confirmEmailChange,
  listOAuthAccounts,
  oauthLinkToken,
  requestEmailChange,
  sendOAuthSignupCode,
  unlinkOAuthAccount,
  confirmAccount,
  getSecurity,
  setTwoFactorRequired,
  newTotpSecret,
  enableTotp,
  disableTotp,
  sendEmailSetupCode,
  enableEmailCodes,
  disableEmailCodes,
  changePassword,
  signOutEverywhere,
  passwordSignIn,
  sendSignInEmailCode,
  completeTwoFactor,
  requestPasswordReset,
  resetPassword,
};
export type { EmailChange, OAuthAccount, Security, TwoFactorMethod, TwoFactorChallenge };
