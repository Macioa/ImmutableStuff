/**
 * Requests for passkeys (registering, signing in, listing, renaming, removing), recovery codes
 * and invitations, through Ithibati's browser ceremonies.
 *
 * @module requests/Passkeys
 * @example
 * ```ts
 * import { registerPasskey, listPasskeys } from "@requests/Passkeys";
 * await registerPasskey(dispatch);
 * ```
 */
import type { Dispatch } from "redux";
import { register, authenticate } from "ithibati";
import { setUserdata, setToken } from "../state/User";
import { storeToken } from "./index";
import { authAPI } from "./User";

// Ceremonies keep their challenge in the auth app's session cookie, which authAPI sends.
const post = (path: string, body: object, dispatch?: Dispatch) =>
  authAPI(
    {
      name: `auth/${path}`,
      route: `auth/${path}`,
      options: { method: "POST", body: JSON.stringify(body) },
    },
    dispatch,
  );

const api = (path: string, method = "GET", body?: object, dispatch?: Dispatch) =>
  authAPI(
    {
      name: `${method} ${path}`,
      route: `api/${path}`,
      options: { method, ...(body ? { body: JSON.stringify(body) } : {}) },
    },
    dispatch,
  );

const signedIn = (dispatch: Dispatch) => (res: any) => {
  if (res.data) dispatch(setUserdata(res.data));
  if (res.token) {
    storeToken(res.token);
    dispatch(setToken(res.token));
  }
  return res as { recovery_codes?: string[]; [key: string]: any };
};

// An invitation token, when present, binds or approves the email server-side.
const registerPasskey = (email: string, dispatch: Dispatch, token?: string | null) =>
  post("registration/challenge", { email, ...(token ? { token } : {}) }, dispatch)
    .then(register)
    .then((credential) =>
      post("registration", { email, credential, ...(token ? { token } : {}) }, dispatch),
    )
    .then(signedIn(dispatch));

const signInWithPasskey = (dispatch: Dispatch) =>
  post("authentication/challenge", {}, dispatch)
    .then(authenticate)
    .then((credential) => post("authentication", { credential }, dispatch))
    .then(signedIn(dispatch));

type Passkey = {
  id: string;
  label: string;
  last_used_at: string | null;
  inserted_at: string;
};

// Signed in: the bearer token makes the server enroll on the current account.
const addPasskey = (label: string) =>
  post("registration/challenge", {})
    .then(register)
    .then((credential) => post("registration", { label, credential }));

const listPasskeys = (): Promise<Passkey[]> => api("users/passkeys").then((res) => res.data);
const renamePasskey = (id: string, label: string) => api(`users/passkeys/${id}`, "PUT", { label });
const deletePasskey = (id: string) => api(`users/passkeys/${id}`, "DELETE");

// Signs in with a single-use code; the last code returns a fresh batch.
const recoverWithCode = (code: string, dispatch: Dispatch) =>
  post("recovery", { code }, dispatch).then(signedIn(dispatch));

const remainingRecoveryCodes = (): Promise<number> =>
  api("users/recovery_codes").then((res) => res.remaining);
const regenerateRecoveryCodes = (): Promise<string[]> =>
  api("users/recovery_codes", "POST").then((res) => res.recovery_codes);

type Invitation = {
  id: string;
  email: string | null;
  note: string | null;
  expires_at: string;
  token?: string;
};

const listInvitations = (): Promise<Invitation[]> => api("invitations").then((res) => res.data);
const createInvitation = (attrs: { email?: string; note?: string }): Promise<Invitation> =>
  api("invitations", "POST", attrs).then((res) => res.data);
const withdrawInvitation = (id: string) => api(`invitations/${id}`, "DELETE");
const inviteLink = (token: string) => `${window.location.origin}/?invite=${token}`;

// The operator code from `mix swag2_auth.setup_code` unlocks the first sign-up.
const authorizeSetup = (code: string) => post("setup", { code });

export {
  api,
  signedIn,
  authorizeSetup,
  listInvitations,
  createInvitation,
  withdrawInvitation,
  inviteLink,
  recoverWithCode,
  remainingRecoveryCodes,
  regenerateRecoveryCodes,
  registerPasskey,
  signInWithPasskey,
  addPasskey,
  listPasskeys,
  renamePasskey,
  deletePasskey,
};
export type { Passkey, Invitation };
