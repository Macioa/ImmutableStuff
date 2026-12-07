/**
 * The five pitches in the owner's words: each headline and its points, with spelling, grammar and
 * capitalisation made consistent (headlines in title case, points in sentence case). Every pitch slide and draft reads its text from here.
 *
 * @module pitches/content
 * @example
 * ```ts
 * import { TOOLKIT } from "./content";
 * TOOLKIT.points; // ["Authentication", "Accounts", ...]
 * ```
 */
export const TOOLKIT = {
  headline: "Comprehensive Toolkit for Business-Ready Applications",
  points: ["Authentication", "Accounts", "Billing", "Email", "Web", "Mobile", "IoT"],
  backbone: "Deterministic backbone for fast, reliable, low-token development",
  easy: "Easy: everything plug-and-play, with ADE-agnostic graph and tool integration",
};

export const EVOLUTION = {
  headline: "Simple Start — EVOLUTIONARY Path Forward",
  points: [
    "Start with a simple client-server",
    "“Pop-off” components to migrate to a distributed architecture as needed",
    "Composable code",
    "Composable architecture",
    "Migratable queues, pub-subs, and log streams",
    "Built-in and extensible server monitoring",
    "Built-in and extensible auto-app documentation",
  ],
};

export const OWNERSHIP = {
  headline: "Total Control — No Lock-In",
  points: [
    "Everything can run locally, in the cloud, or self-hosted as needed",
    "No vendor or provider lock-in",
    "Adapter patterns help avoid external dependencies",
    "Open source, easily modified, and free (pay only for your ADE and hosting)",
  ],
};

export const SECURE = {
  headline: "Security Ready",
  keys: ["Auth", "OAuth", "Multi-factor", "Passkey", "PASETO"],
  vault: ["Secrets manager", "Tenancy", "Cookies", "Session"],
  points: [
    "Out-of-the-box auth, OAuth, multi-factor, and passkeys, with modern enterprise security practices (PASETO, sessions, cookies, tenancy)",
    "Stop sharing env secrets in Slack",
  ],
};

export const FOUNDATIONS = {
  headline: "Strong Foundations",
  points: [
    "The language convenience of JavaScript and Ruby, combined with the correctness and composability of functional programming",
    "Built on the distributed-system powerhouses Erlang and Phoenix",
    "Tools for easy hybrid multirepo and monorepo management",
    "Shared libraries between apps, SOLID principles, and reusable imperative state patterns driven by declarative tooling",
  ],
};
