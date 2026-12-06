/**
 * TEMPORARY copy for the pitch drafts: each pitch's headline, a one-line lede and its pillars,
 * shared by all six layouts so they differ only in design.
 *
 * @module pitch/content
 * @example
 * ```ts
 * import { TOOLKIT } from "./content";
 * TOOLKIT.pillars.map(({ name }) => name);
 * ```
 */
export type Pillar = { name: string; line: string };

export const TOOLKIT = {
  headline: "Everything a business app needs, ready on day one",
  lede: "A comprehensive toolkit for business-ready applications.",
  pillars: [
    { name: "Authentication", line: "Sign-in, OAuth, two-factor and passkeys" },
    { name: "Accounts", line: "Users, teams, invitations and roles" },
    { name: "Billing", line: "Plans and checkout per account" },
    { name: "Email", line: "Transactional mail, caught locally in dev" },
    { name: "Web", line: "React and Redux, served by Phoenix" },
    { name: "Mobile", line: "Expo apps beside the web UI" },
    { name: "IoT", line: "Real-time channels for devices" },
  ] as Pillar[],
  backbone: {
    name: "Deterministic backbone",
    line: "Same input, same output: fast, reliable, low-token development",
  },
  easy: {
    name: "Plug-and-play",
    line: "Every piece is one command, with graph and tool integration for any ADE",
  },
};

export const EVOLUTION = {
  headline: "Start simple. Evolve without a rewrite.",
  lede: "A simple client and server today, with an evolutionary path to whatever you need next.",
  pillars: [
    { name: "Simple client-server", line: "One app, one server, running in minutes" },
    { name: "Pop-off components", line: "Lift a piece out to its own node when it needs to scale" },
    { name: "Composable code", line: "Small modules that combine without glue" },
    { name: "Composable architecture", line: "Apps, databases and workers as parts you rearrange" },
    { name: "Migratable messaging", line: "Queues, pub-subs and log streams that move with you" },
    { name: "Server monitoring", line: "Built in, and yours to extend" },
    { name: "Auto app documentation", line: "Docs written from the code, and yours to extend" },
  ] as Pillar[],
};

export const OWNERSHIP = {
  headline: "You own every line",
  lede: "Full ownership, from the code to where it runs.",
  pillars: [
    { name: "Run anywhere", line: "Local, cloud or self-hosted, as you need" },
    { name: "No lock-in", line: "No vendor or provider owns your stack" },
    { name: "Adapters, not dependencies", line: "Swap any external service behind one interface" },
    { name: "Open source and free", line: "Easy to modify; pay only for your ADE and hosting" },
  ] as Pillar[],
};

export const SECURE = {
  headline: "Secure by default",
  lede: "Enterprise security practices, out of the box.",
  methods: ["Auth", "OAuth", "Multi-factor", "Passkeys"],
  practices: ["PASETO", "Sessions", "Cookies", "Tenancy"],
  pillars: [
    { name: "Out-of-the-box auth", line: "Auth, OAuth, multi-factor and passkeys from the first command" },
    { name: "Modern enterprise practice", line: "PASETO tokens, revocable sessions, secure cookies, proper tenancy" },
    { name: "Secrets stay secret", line: "Stop sharing env secrets in Slack" },
  ] as Pillar[],
};

export const FOUNDATIONS = {
  headline: "Built on strong foundations",
  lede: "Proven technology underneath, so what you build on top lasts.",
  pillars: [
    {
      name: "Convenient and correct",
      line: "The ease of JavaScript and Ruby with the correctness and composability of functional programming",
    },
    { name: "Erlang and Phoenix", line: "Built on the distributed-system powerhouses" },
    { name: "Hybrid repos", line: "Tools for easy multirepo and monorepo management, together" },
    {
      name: "Shared and SOLID",
      line: "Shared libraries between apps, SOLID principles, imperative state patterns driven by declarative tooling",
    },
  ] as Pillar[],
};

export const PITCHES = [
  { n: 1, short: "Toolkit", title: TOOLKIT.headline },
  { n: 2, short: "Evolutionary", title: EVOLUTION.headline },
  { n: 3, short: "Ownership", title: OWNERSHIP.headline },
  { n: 4, short: "Secure", title: SECURE.headline },
  { n: 5, short: "Foundations", title: FOUNDATIONS.headline },
];
