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
  <svg className="df-svg fs-svg" viewBox="0 0 1000 764" role="img" aria-label="Immutable Stack file structure">
    <defs>
      <Icons />
      <Markers />
    </defs>

    {/* umbrella → apps/, config/ */}
    <Card x={20} y={300} w={160} title="my_app_umbrella" icon="i-folder" tone="cyan" />
    <Link d="M180 322 H196 V170 H215" />
    <Link d="M196 322 V604 H215" />
    <Card x={215} y={148} w={105} title="apps" icon="i-folder" tone="cyan" />
    <Card x={215} y={582} w={105} title="config" icon="i-folder" tone="purple" />

    {/* apps/: core apps */}
    <Link d="M320 170 H332 V68 H345" />
    <Link d="M332 148 H345" />
    <Link d="M332 170 V228 H345" />
    <Link d="M332 228 V308 H345" />
    <Link d="M332 308 V417 H338" />
    <text x={630} y={28} textAnchor="middle" className="fs-head fs-head-cyan">REACT / REDUX</text>
    <text x={870} y={28} textAnchor="middle" className="fs-head fs-head-orange">PHOENIX</text>

    <Card x={345} y={40} w={170} h={56} title="my_app (lib)" note="reusable domain libraries" icon="i-layers" tone="cyan" />
    <Chip x={525} y={42} label="Reducers / Selectors" tone="cyan" w={110} />
    <Chip x={640} y={42} label="Request APIs" tone="cyan" w={100} />
    <Chip x={525} y={70} label="Reusable Components" tone="cyan" w={110} />
    <Chip x={640} y={70} label="Type Definitions" tone="cyan" w={100} />
    <Chip x={760} y={42} label="Context APIs" tone="orange" w={105} />
    <Chip x={870} y={42} label="Schemas" tone="orange" w={105} />

    <Card x={345} y={120} w={170} h={56} title="my_app_web" note="web server (app) definition" icon="i-fork" tone="orange" />
    <Chip x={760} y={136} label="Controllers / Channels" tone="orange" w={130} />
    <Chip x={895} y={136} label="Router" tone="orange" w={80} />

    <Card x={345} y={200} w={170} h={56} title="my_app_ui" note="ui definition" icon="i-screen" tone="cyan" />
    <Chip x={525} y={216} label="App Definition" tone="cyan" w={110} />
    <Chip x={640} y={216} label="Global App State" tone="cyan" w={100} />

    <Card x={345} y={280} w={170} h={56} title="my_app_db" note="main database" icon="i-db" tone="purple" />
    <Chip x={760} y={296} label="Repo" tone="orange" w={105} />
    <Chip x={870} y={296} label="Database Migrations" tone="orange" w={105} />

    {/* apps/: components the add_* commands create */}
    <rect x={338} y={346} width={650} height={150} rx={12} className="fs-group" />
    <text x={352} y={364} className="fs-group-label">added components · apps/my_app_…</text>
    {ADDED.map(([title, note, icon, tone], i) => (
      <Card key={title} x={350 + (i % 4) * 158} y={374 + Math.floor(i / 4) * 58} w={150} title={title} note={note} icon={icon} tone={tone as Tone} />
    ))}

    {/* config/ */}
    <Link d="M320 604 H332 V533 H345" />
    <Link d="M332 574 H345" />
    <Link d="M332 604 V664 H345" />
    <Card x={345} y={516} w={190} h={34} title="config.exs" icon="i-doc" tone="purple" />
    <Card x={345} y={558} w={190} h={34} title="runtime.exs" icon="i-doc" tone="purple" />
    <Card x={345} y={604} w={190} h={120} title="<env>" note="one folder per env" icon="i-folder" tone="purple" />
    <Chip x={357} y={656} label="dev" tone="purple" w={80} />
    <Chip x={443} y={656} label="test" tone="purple" w={80} />
    <Chip x={357} y={686} label="prod" tone="purple" w={80} />
    <Chip x={443} y={686} label="docker" tone="purple" w={80} />

    <Link d="M535 664 H552 V621 H570" />
    <Link d="M552 664 H570" />
    <Link d="M552 664 V707 H570" />
    <Card x={570} y={604} w={175} h={34} title="config.exs" icon="i-doc" tone="purple" />
    <Card x={570} y={647} w={175} h={34} title="connections" icon="i-folder" tone="purple" />
    <Card x={570} y={690} w={180} h={34} title="external_service_keys" icon="i-key" tone="purple" />
    <Chip x={755} y={652} label="infisical" tone="purple" w={72} />
    <Chip x={831} y={652} label="databases" tone="purple" w={76} />
    <Chip x={911} y={652} label="cluster" tone="purple" w={68} />
    <Chip x={755} y={695} label="api_token" tone="purple" w={72} />
    <Chip x={831} y={695} label="email" tone="purple" w={76} />
    <Chip x={911} y={695} label="oauth" tone="purple" w={68} />
  </svg>
);
