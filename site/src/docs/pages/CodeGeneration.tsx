/**
 * The Code Generation docs page: how Immutable Stack generates code, the genfile's generator
 * definition, and one section per add command.
 *
 * @module docs/pages/CodeGeneration
 * @example
 * ```tsx
 * <CodeGeneration />
 * ```
 */
import type { ReactNode } from "react";
import { CodeBlock } from "./CodeBlock";
import "./dataflow.css";
import "./code.css";

const WIKI = (page: string) => `https://en.wikipedia.org/wiki/${page}`;

const L = {
  stack: "https://github.com/macioa/immutablestack",
  agentic: WIKI("AI_agent"),
  mcp: "https://modelcontextprotocol.io/",
  ade: "https://www.warp.dev/articles/what-is-an-agentic-development-environment",
  graphify: "https://pypi.org/project/graphifyy/",
  llm: WIKI("Large_language_model"),
  phoenix: "https://www.phoenixframework.org/",
  umbrella: "https://hexdocs.pm/elixir/dependencies-and-umbrella-projects.html#umbrella-projects",
  react: "https://react.dev/",
  expo: "https://expo.dev/",
  postgres: "https://www.postgresql.org/",
  ecto: "https://hexdocs.pm/ecto/Ecto.Repo.html",
  timescale: "https://www.timescale.com/",
  pgvector: "https://github.com/pgvector/pgvector",
  mishka: "https://github.com/mishka-group/mishka_pay",
  stripe: "https://stripe.com/",
  paypal: "https://www.paypal.com/",
  queue: WIKI("Message_queue"),
  pubsub: WIKI("Publish%E2%80%93subscribe_pattern"),
  logstream: WIKI("Event_stream_processing"),
  worker: WIKI("Job_queue"),
  auth: WIKI("Authentication"),
  api: WIKI("Web_API"),
};

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);

const GENERATOR = `const Immutable: ImmutableGenerator = {
  name: "invoice",
  api: "billing",
  db: "ledger",
  ui: ["admin", "customer_portal"],
  generate: {
    http_controller: {
      name: "InvoiceController",
      auth_tags: ["finance", "admin"],
      routes: [
        "routed_index(conn, entity_queries, page_queries) when entity_queries == %{}",
        "routed_index(conn, entity_queries, page_queries) when entity_queries != %{}",
        "create(conn, invoice_list) when is_list(invoice_list)",
        "create(conn, invoice_params)",
        "show(conn, invoice_list) when is_list(invoice_list)",
        'show(conn, %{"id" => id})',
        "update(conn, invoice_list) when is_list(invoice_list)",
        "update(conn, invoice_params) when is_map(invoice_params)",
        "delete(conn, invoice_list) when is_list(invoice_list)",
        'delete(conn, %{"id" => id})',
      ],
    },
    channel_controller: "invoice_channel",
    context: {
      name: "InvoiceContext",
      apiFunctions: [
        "create_invoice(attrs) when is_list(attrs)",
        "create_invoice(invoice_params) when is_map(invoice_params)",
        "delete_invoice(invoices) when is_list(invoices)",
        "delete_invoice(invoice_params) when is_map(invoice_params)",
        "delete_invoice(id) when is_binary(id)",
        "get_invoice!(invoices) when is_list(invoices)",
        "get_invoice!(invoice_params) when is_map(invoice_params)",
        "get_invoice!(id) when is_binary(id)",
        "list_invoices(page_query \\\ %{})",
        "list_invoices_by(entity_queries, page_queries \\\ %{})",
        "update_invoice(invoices) when is_list(invoices)",
        "update_invoice(attrs) when is_map(attrs)",
      ],
    },
    schema: "Invoice",
    databaseTable: "invoices",
    live: {
      auth_tags: ["finance"],
      created: "insert_at_start",
      updated: "insert",
      deleted: "delete",
    },
    liveRequests: {
      name: "useInvoiceLive",
    },
    requests: {
      requestFunctions: [
        "requestInvoice = (invoices: Invoice[], dispatch: Dispatch)",
        "createInvoice = (invoices: Invoice[], dispatch: Dispatch)",
        "updateInvoice = (invoice: Invoice[], dispatch: Dispatch)",
        "deleteInvoice = (invoice: Invoice[], dispatch: Dispatch)",
      ],
    },
    stateSlice: {
      name: "invoiceSlice",
      reducers: [
        "setInvoice(state: InvoiceStoreState, action: PayloadAction<Invoice>",
        "setInvoices(state: InvoiceStoreState, action: PayloadAction<Invoice[]>",
      ],
      selectors: [
        "selectInvoice = (state: GenericAppState)",
        "selectInvoices = (state: GenericAppState)",
      ],
    },
    appstate: "InvoiceStoreState",
    tstype: "Invoice",
    factory: true,
    demoComponents: true,
    test: true,
  },
};`;

/** An add command: its name, title, and usage with a comment on what it adds. */
type AddCommand = [string, string, string];

const ADD_COMMANDS: AddCommand[] = [
  ["-add_api", "Add API", `immutable -add_api <api_name> [port] # Adds a Phoenix web API app to the umbrella, on its own port.`],
  ["-add_auth", "Add Auth", `immutable -add_auth [ui ...] [port] # Adds an auth API app and wires sign in into the named React UIs and mobile apps, or into every one when none are named.`],
  ["-add_db", "Add Database", `immutable -add_db <name> [-time_series] [-vector] # Adds a database app holding its own Ecto Repo. -time_series adds TimescaleDB and -vector adds pgvector.`],
  ["-add_mobile", "Add Mobile", `immutable -add_mobile [name] # Adds an Expo React Native mobile app that shares the stack's libraries, released alone for android or ios.`],
  ["-add_payments", "Add Payments", `immutable -add_payments # Adds plans and checkout through mishka_pay (Stripe, PayPal) to the auth app's accounts, running add_auth first if needed.`],
  ["-add_queue", "Add Queue", `immutable -add_queue <queue_name> [-queue | -pubsub | -logstream] # Adds a queue app: a work queue by default, a pub/sub topic, or a log stream.`],
  ["-add_ui", "Add UI", `immutable -add_ui <ui_name> # Adds a React UI app, registered as its own release component, with sign in when auth is present.`],
  ["-add_worker", "Add Worker", `immutable -add_worker <worker_name> [-queue <queue_name>] # Adds a worker app that works an existing queue, or gets its own queue named after it.`],
];

const byName = (names: string[]) => ADD_COMMANDS.filter(([name]) => names.includes(name));

/** The add commands, grouped by what they add. */
const ADD_GROUPS: [string, AddCommand[]][] = [
  ["Accounts and Payments", byName(["-add_auth", "-add_payments"])],
  ["Apps and Clients", byName(["-add_api", "-add_ui", "-add_mobile"])],
  ["Background Work", byName(["-add_queue", "-add_worker"])],
  ["Data", byName(["-add_db"])],
];

export const CodeGeneration = () => (
  <div className="df-doc">
    <p>
      Code generation in <Ext href={L.stack}>Immutable Stack</Ext> is designed to combine deterministic flows with{" "}
      <Ext href={L.agentic}>agentic</Ext> coding techniques. It has a built in <Ext href={L.mcp}>MCP</Ext>,{" "}
      <Ext href={L.ade}>ADE</Ext> agnostic rulesets, code-based graph navigation through{" "}
      <Ext href={L.graphify}>Graphify</Ext>, and a unique templated control-file based entity generator. All of it is
      installed by default and managed naturally through <Ext href={L.llm}>LLM</Ext> prompts for rapid navigation,
      reliable code patterns, and low token usage.
    </p>

    <h2>Add Commands</h2>
    {ADD_GROUPS.map(([group, commands]) => (
      <section key={group}>
        <h3>{group}</h3>
        {commands.map(([name, title, usage]) => (
          <section key={name} className="cg-command">
            <h4>{title}</h4>
            <CodeBlock lang="sh" code={usage.slice(0, usage.indexOf(" # "))} comment={usage.slice(usage.indexOf(" # ") + 1)} />
          </section>
        ))}
      </section>
    ))}

    <h2>Genfile</h2>
    <CodeBlock lang="ts" code={GENERATOR} />
  </div>
);
