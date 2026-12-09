/**
 * The File Structure docs page: filestructure.md's text as written, its file lists as tables
 * grouped by area with the folders and files added since (config per env, components, docker,
 * agent rules), and the structure diagram redrawn with them.
 *
 * @module docs/pages/FileStructure
 * @example
 * ```tsx
 * <FileStructure />
 * ```
 */
import type { ReactNode } from "react";
import { StructureDiagram } from "./StructureDiagram";
import "./dataflow.css";
import "./code.css";

/** One entry: its name (blank under a repeated name), its path and what it is. */
type Entry = [name: string, path: string, purpose: string];

const ROOT = "my_app_umbrella";

const LIB: Entry[] = [
  ["my_app", `${ROOT}/apps/my_app`, "Reusable domain libraries: schemas, context APIs and the shared TypeScript"],
];

const THIN: Entry[] = [
  ["my_app_web", `${ROOT}/apps/my_app_web`, "Web server (app) definition: endpoint, router, controllers, channels"],
  ["my_app_ui", `${ROOT}/apps/my_app_ui`, "UI definition: the React / Redux app, served by my_app_web"],
  ["my_app_db", `${ROOT}/apps/my_app_db`, "The main database: MyApp.Repo, migrations and seeds"],
];

const ADDED: Entry[] = [
  ["my_app_<name>_db", `${ROOT}/apps/my_app_<name>_db`, "Another database (immutable -add_db): its own repo and migrations"],
  ["my_app_<name>", `${ROOT}/apps/my_app_<name>`, "Another API server (immutable -add_api): endpoint, router, controllers"],
  ["my_app_auth", `${ROOT}/apps/my_app_auth`, "Accounts, sign-in, OAuth and passkeys (immutable -add_auth); plans and checkout (immutable -add_payments)"],
  ["my_app_auth_db", `${ROOT}/apps/my_app_auth_db`, "The auth database: MyApp.AuthRepo and its migrations"],
  ["my_app_<name>_ui", `${ROOT}/apps/my_app_<name>_ui`, "Another UI (immutable -add_ui), e.g. an admin app"],
  ["my_app_<name>_queue", `${ROOT}/apps/my_app_<name>_queue`, "A queue or pubsub (immutable -add_queue)"],
  ["my_app_<name>_worker", `${ROOT}/apps/my_app_<name>_worker`, "A worker consuming a queue (immutable -add_worker)"],
  ["my_app_<name>_mobile", `${ROOT}/apps/my_app_<name>_mobile`, "An Expo mobile app for Android and iOS (immutable -add_mobile)"],
];

const CONFIG: Entry[] = [
  ["config.exs", `${ROOT}/config/config.exs`, "Shared config, and the release components list (config :imm_release_manager)"],
  ["runtime.exs", `${ROOT}/config/runtime.exs`, "Config read at startup"],
  ["<env>/config.exs", `${ROOT}/config/<env>/config.exs`, "Settings for one env: dev, test, prod or docker"],
  ["connections", `${ROOT}/config/<env>/connections`, "Infisical, databases and cluster connections for the env"],
  ["external_service_keys", `${ROOT}/config/<env>/external_service_keys`, "Keys for outside services, one file per category (api_token, email, oauth)"],
];

const ROOT_FILES: Entry[] = [
  ["docker", `${ROOT}/docker`, "Compose files, a dockerfile per component (components/), shared images (shared/) and release builds (build/<env>/)"],
  ["AGENTS.md / CLAUDE.md", `${ROOT}/AGENTS.md`, "Rules for coding agents, linked from .agents/ by AgentSync"],
  [".genfile_<name>.ts", `${ROOT}/.genfile_<name>.ts`, "A generator file (immutable -genfile), run with immutable -gen"],
  [".immutable_history_*.json", `${ROOT}/.immutable_history_<command>.json`, "What each immutable command wrote"],
  ["graphify-out", `${ROOT}/graphify-out`, "The project's knowledge graph"],
  ["lint", `${ROOT}/apps/lint`, "Lint rules shared by the TypeScript apps"],
];

const BACK_FOLDERS: Entry[] = [
  ["database migrations", `${ROOT}/apps/my_app_db/priv/repo/migrations`, "Table definitions"],
  ["schemas", `${ROOT}/apps/my_app/lib/my_app`, "Model definitions"],
  ["context APIs", `${ROOT}/apps/my_app/lib`, "Domain Entity APIS"],
  ["database migrations (added databases)", `${ROOT}/apps/my_app_<name>_db/priv/<name>_repo/migrations`, "Table definitions for each added database"],
  ["channels", `${ROOT}/apps/my_app_web/lib/channels`, "Channel handlers and the user socket (immutable -gen_channel)"],
];

const BACK_FILES: Entry[] = [
  ["Mix.exs", `${ROOT}/mix.exs`, "Phoenix project definition, deps, and compilation (similar to package.json)"],
  ["Application.ex", `${ROOT}/apps/my_app/lib/my_app/application.ex`, "Startup and supervision tree for library"],
  ["", `${ROOT}/apps/my_app_web/lib/my_app_web/application.ex`, "Startup and supervision tree for web app"],
  ["Endpoint.exs", `${ROOT}/apps/my_app_web/lib/my_app_web/endpoint.ex`, "Server connection handling"],
  ["Router.ex", `${ROOT}/apps/my_app_web/lib/my_app_web/router.ex`, "Server request routing"],
  ["Repo", `${ROOT}/apps/my_app_db/lib/my_app/repo.ex`, "Database repo; each added database has its own (e.g. <name>_repo.ex)"],
  ["api_spec.ex", `${ROOT}/apps/my_app_web/lib/my_app_web/api_spec.ex`, "OpenAPI spec of the server's routes, written to priv/openapi.json"],
];

const FRONT_FOLDERS: Entry[] = [
  ["reusable components", `${ROOT}/apps/my_app/lib/typescript/components`, "Render Components, Higher-Order Components"],
  ["reusable state", `${ROOT}/apps/my_app/lib/typescript/state`, "Types, Factories, State Reducers and Selectors"],
  ["request API", `${ROOT}/apps/my_app/lib/typescript/requests`, "Requests"],
  ["utils", `${ROOT}/apps/my_app/lib/typescript/utils`, "Shared helpers, such as the Phoenix socket context for channels"],
  ["ssr", `${ROOT}/apps/my_app/lib/typescript/ssr`, "Server-side rendering for the UI apps"],
];

const FRONT_FILES: Entry[] = [
  ["package.json", `${ROOT}/apps/my_app_ui/package.json`, "UI Package declaration (similar to mix.exs)"],
  ["App.ts", `${ROOT}/apps/my_app_ui/src/App.tsx`, "UI App declaration"],
  ["Store", `${ROOT}/apps/my_app_ui/src/store/index.ts`, "Redux Global App State declaration"],
  ["App.tsx (mobile)", `${ROOT}/apps/my_app_<name>_mobile/src/App.tsx`, "Mobile App declaration"],
  ["app.json", `${ROOT}/apps/my_app_<name>_mobile/app.json`, "Expo app config: name, icons, platforms"],
];

// The domain library's paths: the reusable code, marked wherever it appears
const isLib = (path: string) => path === `${ROOT}/apps/my_app` || path.startsWith(`${ROOT}/apps/my_app/`);

const Table = ({ rows, lib }: { rows: Entry[]; lib?: boolean }) => (
  <table className={lib ? "df-table fs-table fs-table-lib" : "df-table fs-table"}>
    <tbody>
      {rows.map(([name, path, purpose]) => (
        <tr key={path} className={isLib(path) ? "fs-row-lib" : undefined}>
          <td>
            {name && <strong>{name}</strong>}
            {isLib(path) && name && <span className="fs-badge">reusable</span>}
          </td>
          <td>
            <code>{path}</code>
          </td>
          <td>{purpose}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const STACK = "https://github.com/macioa/immutablestack";

const PHOENIX = "https://www.phoenixframework.org/";

const UMBRELLA = "https://hexdocs.pm/elixir/dependencies-and-umbrella-projects.html#umbrella-projects";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);

export const FileStructure = () => (
  <div className="df-doc">
    <p>
      The <Ext href={STACK}>Immutable Stack</Ext> is generated with <Ext href={PHOENIX}>Phoenix</Ext>'s{" "}
      <Ext href={UMBRELLA}>umbrella app generator</Ext>. Additional services can be added as a new 'app' here.{" "}
      <Ext href={STACK}>ImmutableStack</Ext> closely mirrors the <Ext href={UMBRELLA}>umbrella</Ext> structure in{" "}
      <Ext href={PHOENIX}>Phoenix</Ext> with only slight modifications. It is expanded to integrate multiple{" "}
      <Ext href="https://react.dev/">React</Ext> and <Ext href="https://reactnative.dev/">React Native</Ext> apps with
      shared libraries and has a fanned out config structure for convenience. Code is divided into three categories in
      the app folder.
    </p>
    <ul className="det-list">
      <li className="fs-pill-lib">Domain Libraries (80%)</li>
      <li>Thin Server Declaration (10%)</li>
      <li>Thin Client Declaration (10%)</li>
    </ul>
    <figure className="df-figure">
      <StructureDiagram />
    </figure>

    <h2>Components (apps)</h2>
    <h3 className="fs-lib-head">Domain Libraries (80%)</h3>
    <Table rows={LIB} lib />
    <h3>Thin Declarations</h3>
    <Table rows={THIN} />
    <h3>Added components</h3>
    <Table rows={ADDED} />

    <h2>Config</h2>
    <Table rows={CONFIG} />

    <h2>Notable root folders and files</h2>
    <Table rows={ROOT_FILES} />

    <h2>Notable back end folders:</h2>
    <Table rows={BACK_FOLDERS} />

    <h2>Notable back end files:</h2>
    <Table rows={BACK_FILES} />

    <h2>Notable front end folders:</h2>
    <Table rows={FRONT_FOLDERS} />

    <h2>Notable front end files:</h2>
    <Table rows={FRONT_FILES} />
  </div>
);
