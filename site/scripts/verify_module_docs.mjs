/**
 * Checks the Module Docs against their sources and the built site. Every ImmutableStack module
 * TypeDoc covers, every Elixir module in the generated umbrella's apps (except @moduledoc false)
 * and every TypeScript module in its JS apps must have an entry in src/docs/modules_*.json, a
 * generated doc page, a built /docs/<key>/ page framing it, and a link in the docs flyout bundle.
 * Exits 1 and lists what is missing.
 *
 * @module scripts/verify_module_docs
 * @example
 * ```sh
 * npm run build && node scripts/verify_module_docs.mjs ../../ImmutableStack ../../example_project_umbrella
 * ```
 */
import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const [stackDir, projectDir] = process.argv.slice(2).map((dir) => path.resolve(dir)),
  site = path.resolve(import.meta.dirname, ".."),
  dist = path.join(site, "dist"),
  readJson = (file) => JSON.parse(readFileSync(file, "utf8")),
  internal = readJson(path.join(site, "src", "docs", "modules_internal.json")),
  project = readJson(path.join(site, "src", "docs", "modules_project.json"));

const SKIP_DIRS = ["node_modules", "deps", "_build", "dist", "build", "test"];

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? SKIP_DIRS.includes(entry.name) ? [] : walk(path.join(dir, entry.name))
      : [path.join(dir, entry.name)],
  );

const posix = (file) => file.split(path.sep).join("/");

const isTsModule = (file) => /\.tsx?$/.test(file) && !/\.(test|spec)\.tsx?$|\.d\.ts$/.test(file);

// ImmutableStack: the files typedoc.json takes in, named as TypeDoc names them
const stackModules = () => {
  const { entryPoints } = readJson(path.join(stackDir, "typedoc.json"));
  return execSync(`git ls-files ${entryPoints.join(" ")}`, { cwd: stackDir, encoding: "utf8" })
    .split("\n")
    .filter((file) => isTsModule(file) && !/(^|\/)test\//.test(file) && file !== "runners/test_runner.ts")
    .map((file) => file.replace(/\.tsx?$/, ""));
};

const appDirs = () => readdirSync(path.join(projectDir, "apps"), { withFileTypes: true }).filter((e) => e.isDirectory());

// Project Elixir modules, skipping those ExDoc hides with @moduledoc false
const elixirModules = () =>
  appDirs()
    .map(({ name }) => path.join(projectDir, "apps", name, "lib"))
    .filter(existsSync)
    .flatMap(walk)
    .filter((file) => /\.exs?$/.test(file))
    .flatMap((file) =>
      readFileSync(file, "utf8")
        // Heredocs hold example code: a defmodule in @moduledoc is not a module
        .replace(/"""[\s\S]*?"""/g, "")
        .split(/^(?=\s*defmodule\s)/m)
        .filter((chunk) => /^\s*defmodule\s/.test(chunk) && !/@moduledoc\s+false/.test(chunk))
        .map((chunk) => chunk.match(/defmodule\s+([\w.]+)/)[1]),
    );

// Project TypeScript modules: each app's src and lib/typescript, as apps/typedoc.json reads them
const tsModules = () =>
  appDirs()
    .flatMap(({ name }) => ["src", "lib/typescript"].map((sub) => path.join(projectDir, "apps", name, sub)))
    .filter(existsSync)
    .flatMap(walk)
    .filter(isTsModule)
    .map((file) => posix(path.relative(path.join(projectDir, "apps"), file)).replace(/\.tsx?$/, ""));

const missingFrom = (expected, titles) => {
  const have = new Set(titles);
  return [...new Set(expected)].filter((name) => !have.has(name));
};

const bundle = () =>
  readdirSync(path.join(dist, "assets"))
    .filter((file) => file.endsWith(".js"))
    .map((file) => readFileSync(path.join(dist, "assets", file), "utf8"))
    .join("\n");

const builtProblems = (entries, js) =>
  entries.flatMap(({ key, href }) => {
    const page = path.join(dist, "docs", key, "index.html");
    return [
      !existsSync(path.join(dist, href)) && `${key}: no generated page ${href}`,
      !existsSync(page) && `${key}: no built page docs/${key}/`,
      existsSync(page) && !readFileSync(page, "utf8").includes(href) && `${key}: page does not frame ${href}`,
      !js.includes(`"${key}"`) && `${key}: not in the flyout bundle`,
    ].filter(Boolean);
  });

const report = (label, problems) => {
  console.log(`${problems.length ? "FAIL" : "ok  "} ${label}${problems.length ? ` (${problems.length})` : ""}`);
  problems.slice(0, 40).forEach((problem) => console.log(`     ${problem}`));
  return problems.length;
};

const ex = project.filter(({ key }) => key.startsWith("project-ex-")),
  ts = project.filter(({ key }) => key.startsWith("project-ts-")),
  failures = [
    report(`ImmutableStack modules indexed (${internal.length})`, missingFrom(stackModules(), internal.map((e) => e.title))),
    report(`Project Elixir modules indexed (${ex.length})`, missingFrom(elixirModules(), ex.map((e) => e.title))),
    report(`Project TypeScript modules indexed (${ts.length})`, missingFrom(tsModules(), ts.map((e) => e.title))),
    report("Every module built, framed and in the flyout", builtProblems([...internal, ...project], bundle())),
  ].reduce((sum, count) => sum + count, 0);

process.exit(failures ? 1 : 0);
