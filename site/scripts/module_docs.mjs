/**
 * Rebuilds the Module Docs pages. "internal" runs TypeDoc on an ImmutableStack checkout;
 * "project" runs `mix docs` (ExDoc plus TypeDoc into doc/typescript) in a generated umbrella and
 * copies doc/ over. Output goes to public/module-docs/<kind>.
 *
 * @module scripts/module_docs
 * @example
 * ```sh
 * node scripts/module_docs.mjs internal ../../ImmutableStack
 * node scripts/module_docs.mjs project ../../docsite2_umbrella
 * ```
 */
import { execSync } from "node:child_process";
import { cpSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const [kind, source] = process.argv.slice(2),
  site = path.resolve(import.meta.dirname, ".."),
  out = path.join(site, "public", "module-docs", kind || ""),
  src = source && path.resolve(source),
  run = (command, cwd) => execSync(command, { cwd, stdio: "inherit" }),
  // ExDoc's index.html only redirects; this page links the Elixir and TypeScript halves
  LANDING = `<!doctype html><meta charset="utf-8"><title>Project Modules</title>
<style>body{font-family:system-ui;background:#1b1b1f;color:#eee;padding:2rem}a{display:block;margin:1rem 0;color:#61dafb;font-size:1.2rem}</style>
<h1>Project Modules</h1><p>Docs from a project with every immutable command run.</p>
<a href="index.html">Elixir (ExDoc)</a><a href="typescript/index.html">TypeScript (TypeDoc)</a>`;

if (!["internal", "project"].includes(kind) || !src)
  throw new Error("Usage: node scripts/module_docs.mjs <internal|project> <source dir>");

rmSync(out, { recursive: true, force: true });

switch (kind) {
  case "internal":
    run(`npx typedoc --out "${out}"`, src);
    break;
  case "project":
    run("mix docs", src);
    cpSync(path.join(src, "doc"), out, { recursive: true });
    writeFileSync(path.join(out, "landing.html"), LANDING);
    break;
}

console.log(`Module docs (${kind}) written to ${out}`);
