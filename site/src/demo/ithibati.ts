/**
 * Demo-only stand-in for the ithibati WebAuthn helpers: returns a fake credential instead of
 * asking the browser for a passkey, so passkey menus work without a server.
 *
 * @module demo/ithibati
 * @example
 * ```ts
 * import { register } from "ithibati"; // aliased here by vite.config.ts
 * const credential = await register({ challenge: "demo" });
 * ```
 */
const fakeCredential = (kind: string) =>
  new Promise((resolve) => setTimeout(() => resolve({ id: `demo-${kind}`, type: "public-key" }), 300));

export const register = (_options: unknown) => fakeCredential("registration");
export const authenticate = (_options: unknown) => fakeCredential("authentication");
