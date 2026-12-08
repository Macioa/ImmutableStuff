/**
 * Rebuilds the Module Docs pages and their index. "internal" runs TypeDoc on an ImmutableStack
 * checkout; "project" runs `mix docs` (ExDoc plus TypeDoc into doc/typescript) in a generated
 * umbrella and copies doc/ over. Output goes to public/module-docs/<kind>, and the module list the
 * docs flyout reads goes to src/docs/modules_<kind>.json: one entry per module, grouped by the
 * ImmutableStack folder, or by the umbrella app (Elixir) and JS app (TypeScript) that holds it.
 *
 * @module scripts/module_docs
 * @example
 * ```sh
 * node scripts/module_docs.mjs internal ../../ImmutableStack
 * node scripts/module_docs.mjs project ../../example_project_umbrella
 * ```
 */
import { execSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const [kind, source] = process.argv.slice(2),
  site = path.resolve(import.meta.dirname, ".."),
  out = path.join(site, "public", "module-docs", kind || ""),
  indexFile = path.join(site, "src", "docs", `modules_${kind}.json`),
  src = source && path.resolve(source),
  run = (command, cwd) => execSync(command, { cwd, stdio: "inherit" }),
  // ExDoc's index.html only redirects; this page links the Elixir and TypeScript halves
  LANDING = `<!doctype html><meta charset="utf-8"><title>Project Modules</title>
<style>body{font-family:system-ui;background:#1b1b1f;color:#eee;padding:2rem}a{display:block;margin:1rem 0;color:#61dafb;font-size:1.2rem}</style>
<h1>Project Modules</h1><p>Docs from a project with every immutable command run.</p>
<a href="index.html">Elixir (ExDoc)</a><a href="typescript/index.html">TypeScript (TypeDoc)</a>`;

const slug = (text) => text.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase();

const SKIP_DIRS = ["node_modules", "deps", "_build", "dist"];

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? SKIP_DIRS.includes(entry.name) ? [] : walk(path.join(dir, entry.name))
      : [path.join(dir, entry.name)],
  );

// TypeDoc JSON: one child per module, named by its @module tag (else its path without extension)
const typedocModules = (jsonFile) => JSON.parse(readFileSync(jsonFile, "utf8")).children ?? [];

// A module's source file without extension: unique where @module names repeat across apps
const sourcePath = ({ name, sources }) => sources?.[0]?.fileName?.replace(/\.[jt]sx?$/, "") ?? name;

// TypeDoc's file name for a module page: path separators become underscores, and a name already
// taken gets -1, -2... in the order the JSON lists the modules
const typedocPages = (modules) =>
  modules.reduce(
    ({ seen, pages }, { name }) => {
      const base = name.replaceAll("/", "_").toLowerCase(),
        count = seen[base] ?? 0,
        file = `${name.replaceAll("/", "_")}${count ? `-${count}` : ""}.html`;
      return { seen: { ...seen, [base]: count + 1 }, pages: [...pages, `modules/${file}`] };
    },
    { seen: {}, pages: [] },
  ).pages;

const typedocEntries = (jsonFile, { prefix, base, group, bySource = false }) => {
  const modules = typedocModules(jsonFile),
    pages = typedocPages(modules);
  return modules.map((mod, index) => {
    const title = bySource ? sourcePath(mod) : mod.name;
    return { section: group(title), key: slug(`${prefix}-${title}`), title, href: `${base}/${pages[index]}` };
  });
};

// Heredocs hold example code (a defmodule in @moduledoc is not a module), so they are dropped first
const withoutHeredocs = (code) => code.replace(/"""[\s\S]*?"""/g, "");

const definedModules = (file) =>
  [...withoutHeredocs(readFileSync(file, "utf8")).matchAll(/^\s*defmodule\s+([\w.]+)/gm)].map(([, mod]) => mod);

// Which umbrella app defines each Elixir module, read from apps/*/lib
const elixirApps = (umbrella) =>
  readdirSync(path.join(umbrella, "apps")).flatMap((app) => {
    const lib = path.join(umbrella, "apps", app, "lib");
    if (!existsSync(lib)) return [];
    return walk(lib)
      .filter((file) => /\.exs?$/.test(file))
      .flatMap((file) => definedModules(file).map((mod) => [mod, app]));
  });

// The lib app's modules (ExampleProject.*) keep their app's snake name in their page key
// (project-ex-example_project-application), as the published /docs/<key>/ pages have it
const libKey = (umbrella) => {
  const app = path.basename(umbrella).replace(/_umbrella$/, ""),
    mixFile = path.join(umbrella, "apps", app, "mix.exs"),
    lib = existsSync(mixFile) ? readFileSync(mixFile, "utf8").match(/mod:\s*\{(\w+)\.Application/)?.[1] : null,
    own = lib && new RegExp(`^${lib}(?=\\.|$)`);
  return (mod) => slug(`project-ex-${own ? mod.replace(own, app) : mod}`);
};

const exdocEntries = (umbrella) => {
  const owner = new Map(elixirApps(umbrella)),
    key = libKey(umbrella);
  return readdirSync(out)
    .filter((file) => /^[A-Z][\w.]*\.html$/.test(file))
    .map((file) => file.replace(/\.html$/, ""))
    .map((mod) => ({
      section: `Elixir · ${owner.get(mod) ?? "other"}`,
      key: key(mod),
      title: mod,
      href: `module-docs/project/${mod}.html`,
    }));
};

const bySectionThenTitle = (a, b) => a.section.localeCompare(b.section) || a.title.localeCompare(b.title);

const writeIndex = (entries) => {
  const sorted = [...entries].sort(bySectionThenTitle),
    missing = sorted.filter(({ href }) => !existsSync(path.join(site, "public", href)));
  if (missing.length) throw new Error(`Module pages missing:\n${missing.map(({ href }) => href).join("\n")}`);
  writeFileSync(indexFile, `${JSON.stringify(sorted, null, 1)}\n`);
  console.log(`${sorted.length} modules indexed in ${indexFile}`);
};

if (!["internal", "project"].includes(kind) || !src)
  throw new Error("Usage: node scripts/module_docs.mjs <internal|project> <source dir>");

rmSync(out, { recursive: true, force: true });

switch (kind) {
  case "internal": {
    const json = path.join(out, "modules.json");
    run(`npx typedoc --out "${out}" --json "${json}"`, src);
    writeIndex(
      typedocEntries(json, {
        prefix: "stack",
        base: "module-docs/internal",
        group: (name) => (name.includes("/") ? name.split("/")[0] : "root"),
        bySource: true,
      }),
    );
    break;
  }
  case "project": {
    const tsJson = path.join(src, "doc", "typescript", "modules.json");
    run("mix docs", src);
    run(`pnpm exec typedoc --json "${tsJson}"`, path.join(src, "apps"));
    cpSync(path.join(src, "doc"), out, { recursive: true });
    writeFileSync(path.join(out, "landing.html"), LANDING);
    writeIndex([
      ...exdocEntries(src),
      ...typedocEntries(path.join(out, "typescript", "modules.json"), {
        prefix: "project-ts",
        base: "module-docs/project/typescript",
        group: (name) => `TypeScript · ${name.split("/")[0]}`,
        bySource: true,
      }),
    ]);
    break;
  }
}

console.log(`Module docs (${kind}) written to ${out}`);
