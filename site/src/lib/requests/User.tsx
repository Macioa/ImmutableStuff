/**
 * Requests to the auth app for the current user: sign in, register, sign out, update and OAuth.
 *
 * @module requests/User
 * @example
 * ```ts
 * import { loginUser, requestCurrentUser } from "@requests/User";
 * await loginUser({ email, password }, dispatch);
 * ```
 */
import type { Dispatch } from "redux";
import { setUserdata, setToken } from "../state/User";
import { storeToken, withSlash, Request } from "./index";
import type { requestAPIinterface } from "./index";
import type { User } from "../state/User";
import { DEMO_USER, DEMO_TOKEN } from "../../demo/mock_api";
import type { UserResponse, CountUserResponse, PartialUserResponse } from "./UserResponse";

const AUTH_URL = withSlash((import.meta as any).env["VITE_UI_AUTH_URL"] || "http://localhost:4001");

// Auth requests go through the shared request core (tracked in requestsStore) and
// keep the auth app's session cookie, so they always send credentials
const authAPI = <T = any,>(details: requestAPIinterface, dispatch?: Dispatch) =>
  Request.API<T>(
    {
      baseUrl: AUTH_URL,
      ...details,
      options: { credentials: "include", ...details.options },
    },
    dispatch,
  );

const authRequest = (
  route: string,
  options: RequestInit,
  dispatch: Dispatch,
  name: string,
  callback?: (data: any) => void,
) => authAPI({ name, route: `api/${route}`, options, callback }, dispatch);

// ** IMMUTABLE User REQUEST_API 2484e23c-edf7-4244-b522-d3cbeb0f57f8 **
const requestCurrentUser = (dispatch: Dispatch) => {
  return authRequest(
    "users/settings",
    { method: "GET" },
    dispatch,
    "fetchCurrentUser",
    (res: any) => {
      if (res.data) {
        dispatch(setUserdata(res.data));
      }
      if (res.token) {
        storeToken(res.token);
        dispatch(setToken(res.token));
      }
    },
  ) as Promise<UserResponse>;
};
// ** IMMUTABLE User REQUEST_API 2484e23c-edf7-4244-b522-d3cbeb0f57f8 **

// ** IMMUTABLE User REQUEST_API d608eb42-1848-4a4c-a9f7-315cb6294541 **
const updateUser = (user: User, dispatch: Dispatch) =>
  authRequest(
    "users/settings",
    {
      method: "PUT",
      body: JSON.stringify(user),
    },
    dispatch,
    "updateUser",
    (_data: any) => null,
  ) as Promise<PartialUserResponse>;
// ** IMMUTABLE User REQUEST_API d608eb42-1848-4a4c-a9f7-315cb6294541 **

// ** IMMUTABLE User REQUEST_API a1b2c3d4-e5f6-7890-abcd-ef1234567890 **
const loginUser = (credentials: { email: string; password: string }, dispatch: Dispatch) =>
  authRequest(
    "users/log_in",
    {
      method: "POST",
      body: JSON.stringify({ user: credentials }),
    },
    dispatch,
    "loginUser",
    (res: any) => {
      if (res.data) dispatch(setUserdata(res.data));
      if (res.token) {
        storeToken(res.token);
        dispatch(setToken(res.token));
      }
    },
  ) as Promise<UserResponse>;
// ** IMMUTABLE User REQUEST_API a1b2c3d4-e5f6-7890-abcd-ef1234567890 **

// ** IMMUTABLE User REQUEST_API b2c3d4e5-f6a7-8901-bcde-f12345678901 **
const registerUser = (userData: { email: string; password: string }, dispatch: Dispatch) =>
  authRequest(
    "users/register",
    {
      method: "POST",
      body: JSON.stringify({ user: userData }),
    },
    dispatch,
    "registerUser",
    (res: any) => {
      if (res.data) dispatch(setUserdata(res.data));
      if (res.token) {
        storeToken(res.token);
        dispatch(setToken(res.token));
      }
    },
  ) as Promise<UserResponse>;
// ** IMMUTABLE User REQUEST_API b2c3d4e5-f6a7-8901-bcde-f12345678901 **

// ** IMMUTABLE User REQUEST_API c3d4e5f6-g7h8-9012-cdef-012345678901 **
const logoutUser = (dispatch: Dispatch) =>
  authRequest(
    "users/log_out",
    {
      method: "DELETE",
    },
    dispatch,
    "logoutUser",
    () => {
      dispatch(setUserdata(null as any));
      storeToken(null);
      dispatch(setToken(""));
    },
  ) as Promise<CountUserResponse>;
// ** IMMUTABLE User REQUEST_API c3d4e5f6-g7h8-9012-cdef-012345678901 **

// ** IMMUTABLE User REQUEST_API d4e5f6g7-h8i9-0123-def0-123456789012 **
type OAuthProvider = { name: string; label: string };

// Only providers with configured keys come back, so an empty list hides OAuth entirely
const requestOAuthProviders = (): Promise<OAuthProvider[]> =>
  authAPI({ name: "fetchOAuthProviders", route: "api/oauth/providers" })
    .then(({ data }) => data || [])
    .catch(() => []);

// With a link token from the account page the provider account is linked, not signed in to
// DEMO ONLY: no popup; a short pause, then the same success message a real popup posts
const initiateOAuth = (provider: string, _redirectTo?: string, link?: string) =>
  setTimeout(
    () =>
      link
        ? window.postMessage({ type: "oauth_linked", provider }, window.location.origin)
        : window.postMessage(
            { type: "oauth_success", userData: { data: DEMO_USER, token: DEMO_TOKEN } },
            window.location.origin,
          ),
    400,
  );
// ** IMMUTABLE User REQUEST_API d4e5f6g7-h8i9-0123-def0-123456789012 **

export {
  AUTH_URL,
  authAPI,
  requestCurrentUser,
  updateUser,
  loginUser,
  registerUser,
  logoutUser,
  initiateOAuth,
  requestOAuthProviders,
};
export type { OAuthProvider };
