/**
 * The Immutable Stack file structure as a tree: the umbrella holds apps/ and config/; apps/ holds
 * the core apps (lib, web, ui) with what each contains, and the components the add_* commands
 * create; config/ holds the shared files and one folder per env with its connections and keys.
 *
 * @module docs/pages/StructureDiagram
 * @example
 * ```tsx
 * <StructureDiagram />
 * ```
 */
import { Icons, Markers } from "./diagram_icons";

type Tone = "cyan" | "orange" | "purple";

// A folder or app: icon, name and an optional note under it
const Card = ({ x, y, w, title, note, icon, tone, h = 44 }: {
  x: number; y: number; w: number; title: string; note?: string; icon: string; tone: Tone; h?: number;
}) => (
  <g className={`df-pill df-${tone} fs-card`}>
    <rect x={x} y={y} width={w} height={h} rx={10} />
    <use href={`#${icon}`} x={x + 10} y={y + 11} width={18} height={18} />
    <text x={x + 34} y={note ? y + 19 : y + 26} className="fs-title">{title}</text>
    {note && <text x={x + 34} y={y + 35} className="fs-note">{note}</text>}
  </g>
);

// What an app holds, as a small chip
const Chip = ({ x, y, label, tone, w = 100 }: { x: number; y: number; label: string; tone: Tone; w?: number }) => (
  <g className={`fs-chip fs-chip-${tone}`}>
    <rect x={x} y={y} width={w} height={24} rx={12} />
    <text x={x + w / 2} y={y + 16} textAnchor="middle">{label}</text>
  </g>
);

const Link = ({ d }: { d: string }) => <path d={d} className="fs-link" />;

const ADDED: [string, string, string, string][] = [
  ["<name>", "API · add_api", "i-oneway", "orange"],
  ["auth", "accounts · add_auth", "i-key", "orange"],
  ["<name>_ui", "UI · add_ui", "i-screen", "cyan"],
  ["<name>_db", "database · add_db", "i-db", "purple"],
  ["<name>_queue", "queue, pubsub · add_queue", "i-merge", "orange"],
  ["<name>_worker", "worker · add_worker", "i-gear", "orange"],
  ["<name>_mobile", "Expo app · add_mobile", "i-phone", "cyan"],
];

export const StructureDiagram = () => (
  <svg className="df-svg fs-svg" viewBox="0 0 1000 828" role="img" aria-label="Immutable Stack file structure">
    <defs>
      <Icons />
      <Markers />
    </defs>

    {/* umbrella → apps/, config/ */}
    <Card x={20} y={300} w={160} title="my_app_umbrella" icon="i-folder" tone="cyan" />
    <Link d="M180 322 H196 V170 H215" />
    <Link d="M196 322 V668 H215" />
    <Card x={215} y={148} w={105} title="apps" icon="i-folder" tone="cyan" />
    <Card x={215} y={646} w={105} title="config" icon="i-folder" tone="purple" />

    {/* apps/: the domain library, set apart; the thin declarations under it */}
    <Link d="M320 170 H332 V94 H352" />
    <Link d="M332 170 V196 H352" />
    <Link d="M332 196 V276 H352" />
    <Link d="M332 276 V356 H352" />
    <Link d="M332 356 V485 H338" />
    <text x={655} y={28} textAnchor="middle" className="fs-head fs-head-cyan">REACT / REDUX</text>
    <text x={875} y={28} textAnchor="middle" className="fs-head fs-head-orange">PHOENIX</text>

    <rect x={338} y={38} width={650} height={98} rx={14} className="fs-lib" />
    <text x={352} y={56} className="fs-lib-label">DOMAIN LIBRARIES (80%) · reusable code</text>
    <Card x={352} y={66} w={175} h={60} title="my_app (lib)" note="reusable domain libraries" icon="i-layers" tone="cyan" />
    <Chip x={540} y={68} label="Reducers / Selectors" tone="cyan" w={112} />
    <Chip x={657} y={68} label="Request APIs" tone="cyan" w={100} />
    <Chip x={540} y={98} label="Reusable Components" tone="cyan" w={112} />
    <Chip x={657} y={98} label="Type Definitions" tone="cyan" w={100} />
    <Chip x={770} y={68} label="Context APIs" tone="orange" w={100} />
    <Chip x={875} y={68} label="Schemas" tone="orange" w={100} />

    <rect x={338} y={152} width={650} height={240} rx={12} className="fs-thin" />
    <text x={352} y={168} className="fs-group-label">thin declarations (10%)</text>
    <Card x={352} y={174} w={175} title="my_app_web" note="web server (app) definition" icon="i-fork" tone="orange" />
    <Chip x={770} y={184} label="Controllers / Channels" tone="orange" w={130} />
    <Chip x={905} y={184} label="Router" tone="orange" w={70} />

    <Card x={352} y={254} w={175} title="my_app_ui" note="ui definition" icon="i-screen" tone="cyan" />
    <Chip x={540} y={264} label="App Definition" tone="cyan" w={112} />
    <Chip x={657} y={264} label="Global App State" tone="cyan" w={100} />

    <Card x={352} y={334} w={175} title="my_app_db" note="main database" icon="i-db" tone="purple" />
    <Chip x={770} y={344} label="Repo" tone="orange" w={100} />
    <Chip x={875} y={344} label="Database Migrations" tone="orange" w={100} />

    {/* apps/: components the add_* commands create */}
    <rect x={338} y={410} width={650} height={150} rx={12} className="fs-group" />
    <text x={352} y={428} className="fs-group-label">added components · apps/my_app_…</text>
    {ADDED.map(([title, note, icon, tone], i) => (
      <Card key={title} x={350 + (i % 4) * 158} y={438 + Math.floor(i / 4) * 58} w={150} title={title} note={note} icon={icon} tone={tone as Tone} />
    ))}

    {/* config/ */}
    <Link d="M320 668 H332 V597 H345" />
    <Link d="M332 638 H345" />
    <Link d="M332 668 V728 H345" />
    <Card x={345} y={580} w={190} h={34} title="config.exs" icon="i-doc" tone="purple" />
    <Card x={345} y={622} w={190} h={34} title="runtime.exs" icon="i-doc" tone="purple" />
    <Card x={345} y={668} w={190} h={120} title="<env>" note="one folder per env" icon="i-folder" tone="purple" />
    <Chip x={357} y={720} label="dev" tone="purple" w={80} />
    <Chip x={443} y={720} label="test" tone="purple" w={80} />
    <Chip x={357} y={750} label="prod" tone="purple" w={80} />
    <Chip x={443} y={750} label="docker" tone="purple" w={80} />

    <Link d="M535 728 H552 V685 H570" />
    <Link d="M552 728 H570" />
    <Link d="M552 728 V771 H570" />
    <Card x={570} y={668} w={175} h={34} title="config.exs" icon="i-doc" tone="purple" />
    <Card x={570} y={711} w={175} h={34} title="connections" icon="i-folder" tone="purple" />
    <Card x={570} y={754} w={180} h={34} title="external_service_keys" icon="i-key" tone="purple" />
    <Chip x={755} y={716} label="infisical" tone="purple" w={72} />
    <Chip x={831} y={716} label="databases" tone="purple" w={76} />
    <Chip x={911} y={716} label="cluster" tone="purple" w={68} />
    <Chip x={755} y={759} label="api_token" tone="purple" w={72} />
    <Chip x={831} y={759} label="email" tone="purple" w={76} />
    <Chip x={911} y={759} label="oauth" tone="purple" w={68} />
  </svg>
);
