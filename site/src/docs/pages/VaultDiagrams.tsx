/**
 * The vault diagrams on the Authentication & Security docs page: the browser and server anatomy of
 * a vault field, then the threats each barrier stops.
 *
 * @module docs/pages/VaultDiagrams
 * @example
 * ```tsx
 * <VaultDiagrams />
 * ```
 */

const CYAN = "#61dafb", ORANGE = "#ff4500", PURPLE = "#d27bff", RED = "#ff5c7a", GREEN = "#5cffa8";

const Defs = ({ id }: { id: string }) => (
  <defs>
    <marker id={`${id}-hc`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="#61dafb"/></marker>
    <marker id={`${id}-ho`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="#ff4500"/></marker>
    <marker id={`${id}-hr`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="#ff5c7a"/></marker>
  </defs>
);

const Cross = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r="11" style={{ fill: "rgba(255,92,122,.18)", stroke: RED }}/>
    <path d={`M${x - 5} ${y - 5}L${x + 5} ${y + 5}M${x + 5} ${y - 5}L${x - 5} ${y + 5}`} style={{ stroke: RED, strokeWidth: 2 }}/>
  </g>
);

/* ---------- Option 1: browser window anatomy + server anatomy ---------- */

const BrowserAnatomy = () => (
  <svg className="ch-svg" viewBox="0 0 900 420" role="img" aria-label="Browser window at app.example.com with the vault iframe at vault.example.com; a malicious script in the app page is stopped at the iframe edge and at the closed shadow root">
    <Defs id="vc1a"/>
    <rect x="20" y="16" width="860" height="388" rx="10" className="box"/>
    <path d="M20 52H880" className="rule"/>
    {[40, 58, 76].map((x) => <circle key={x} cx={x} cy="34" r="5" style={{ fill: "rgba(230,251,255,.25)" }}/>)}
    <rect x="100" y="23" width="360" height="22" rx="11" className="box c"/>
    <text x="280" y="38" textAnchor="middle" className="code mono">https://app.example.com</text>

    <text x="44" y="82" className="t" style={{ fill: CYAN }}>App page · React UI</text>
    <rect x="44" y="96" width="250" height="56" rx="6" className="box c"/>
    <text x="169" y="119" textAnchor="middle" className="code mono">&lt;Kind&gt;VaultPanel</text>
    <text x="169" y="138" textAnchor="middle" className="lbl">Redux · cookies · localStorage</text>

    <rect x="44" y="196" width="250" height="64" rx="6" style={{ fill: "rgba(255,92,122,.12)", stroke: RED, strokeDasharray: "5 4" }}/>
    <text x="169" y="220" textAnchor="middle" className="t" style={{ fill: RED }}>Malicious script</text>
    <text x="169" y="240" textAnchor="middle" className="lbl">XSS bug or compromised npm package</text>

    <rect x="470" y="70" width="390" height="300" rx="8" style={{ fill: "rgba(210,123,255,.06)", stroke: PURPLE, strokeWidth: 2 }}/>
    <text x="490" y="94" className="t" style={{ fill: PURPLE }}>iframe · vault.example.com</text>
    <text x="490" y="112" className="lbl">separate origin: CSP default-src 'none'</text>
    <rect x="510" y="150" width="310" height="120" rx="8" className="box p" style={{ strokeDasharray: "6 4" }}/>
    <text x="665" y="176" textAnchor="middle" className="t">closed shadow root</text>
    <rect x="560" y="196" width="210" height="30" rx="6" className="box"/>
    <text x="665" y="216" textAnchor="middle" className="code mono">plaintext value</text>
    <text x="665" y="252" textAnchor="middle" className="lbl mono">element.shadowRoot → null</text>
    <text x="490" y="300" className="lbl">frame-ancestors: app origin only</text>
    <text x="490" y="318" className="lbl">Cache-Control no-store · Referrer-Policy no-referrer</text>
    <text x="490" y="336" className="lbl">connect-src: api origin only</text>

    <path d="M294 124H466" className="push" markerEnd="url(#vc1a-ho)"/>
    <text x="380" y="116" textAnchor="middle" className="lbl">postMessage</text>
    <text x="380" y="140" textAnchor="middle" className="lbl">origin-checked</text>

    <path d="M294 214H458" className="push" style={{ stroke: RED }} markerEnd="url(#vc1a-hr)"/>
    <Cross x={470} y={214}/>
    <text x="380" y="206" textAnchor="middle" className="lbl" style={{ fill: RED }}>read iframe DOM</text>
    <path d="M294 246C380 246 420 300 498 262" className="push" style={{ stroke: RED, strokeDasharray: "4 3" }} markerEnd="url(#vc1a-hr)"/>
    <Cross x={510} y={258}/>
    <text x="360" y="290" textAnchor="middle" className="lbl" style={{ fill: RED }}>query the shadow root</text>

    <text x="44" y="330" className="lbl">Blocked by the same-origin policy, then</text>
    <text x="44" y="346" className="lbl">by the closed shadow root.</text>
    <text x="450" y="394" textAnchor="middle" className="lbl">Plaintext never enters React state, Redux, cookies, localStorage or the app's network responses</text>
  </svg>
);

const ServerAnatomy = () => (
  <svg className="ch-svg" viewBox="0 0 900 400" role="img" aria-label="Server side: only the Phoenix API holds the encryption key; the database, its backups and the logs hold only ciphertext or redacted values">
    <Defs id="vc1b"/>
    <rect x="30" y="20" width="300" height="200" rx="10" className="box o"/>
    <text x="180" y="46" textAnchor="middle" className="t" style={{ fill: ORANGE }}>api.example.com · Phoenix</text>
    <rect x="54" y="62" width="252" height="34" rx="6" className="box" style={{ stroke: GREEN }}/>
    <text x="180" y="84" textAnchor="middle" className="code mono">VAULT_ENCRYPTION_KEY</text>
    <text x="180" y="120" textAnchor="middle" className="lbl">AES-256-GCM · random 12-byte IV per value</text>
    <text x="180" y="146" textAnchor="middle" className="lbl mono">/vault_api/reveal | write</text>
    <text x="180" y="164" textAnchor="middle" className="lbl">decrypts only for a valid vault token</text>
    <text x="180" y="196" textAnchor="middle" className="lbl">plaintext goes only to the vault origin</text>

    <rect x="470" y="20" width="400" height="170" rx="10" className="box p"/>
    <text x="670" y="46" textAnchor="middle" className="t" style={{ fill: PURPLE }}>Database rows</text>
    {["iv 9f3a… · ct 7c1e0b… · tag 41d…", "iv 02bd… · ct e88a41… · tag 9a0…", "iv c71f… · ct 3b6d92… · tag e5c…"].map((r, i) => (
      <g key={r}>
        <rect x="494" y={62 + i * 38} width="352" height="30" rx="5" className="box"/>
        <text x="670" y={82 + i * 38} textAnchor="middle" className="code mono">{r}</text>
      </g>
    ))}
    <path d="M330 104H466" className="join" markerEnd="url(#vc1b-hc)"/>
    <text x="398" y="96" textAnchor="middle" className="lbl">ciphertext</text>

    <rect x="30" y="260" width="300" height="110" rx="10" className="box c"/>
    <text x="180" y="286" textAnchor="middle" className="t" style={{ fill: CYAN }}>Logs</text>
    <text x="180" y="314" textAnchor="middle" className="code mono">secret: [redacted]</text>
    <text x="180" y="344" textAnchor="middle" className="lbl">Ecto type redact: true</text>
    <path d="M180 220V256" className="join" markerEnd="url(#vc1b-hc)"/>

    <rect x="470" y="250" width="400" height="120" rx="10" style={{ fill: "rgba(255,92,122,.10)", stroke: RED, strokeDasharray: "5 4" }}/>
    <text x="670" y="276" textAnchor="middle" className="t" style={{ fill: RED }}>Leaked dump or backup</text>
    <text x="670" y="302" textAnchor="middle" className="code mono">ct 7c1e0b… · ct e88a41… · ct 3b6d92…</text>
    <text x="670" y="328" textAnchor="middle" className="lbl">only ciphertext: the key never leaves the API</text>
    <text x="670" y="350" textAnchor="middle" className="lbl">and is not in the database</text>
    <path d="M670 190V246" className="join" style={{ stroke: RED, strokeDasharray: "4 3" }} markerEnd="url(#vc1b-hr)"/>
  </svg>
);

const AnatomyPair = () => (
  <>
    <BrowserAnatomy/>
    <ServerAnatomy/>
  </>
);

/* ---------- Option 2: threat cards ---------- */

type Threat = { title: string; attack: string; barrier: [string, string]; verdict: "BLOCKED" | "LIMITED" };

const THREATS: Threat[] = [
  { title: "XSS in the app", attack: "script runs on app.example.com", barrier: ["same-origin policy +", "closed shadow root"], verdict: "BLOCKED" },
  { title: "Malicious npm package", attack: "code bundled into the React UI", barrier: ["cannot read the iframe DOM;", "plaintext never in Redux"], verdict: "BLOCKED" },
  { title: "Another site embeds the vault", attack: "evil.example frames the vault page", barrier: ["CSP frame-ancestors:", "app origin only"], verdict: "BLOCKED" },
  { title: "Leaked DB dump or backup", attack: "attacker copies the database", barrier: ["AES-256-GCM, key only", "on the Phoenix server"], verdict: "BLOCKED" },
  { title: "Stolen log files", attack: "attacker reads server logs", barrier: ["Ecto type redact: true", "values never logged"], verdict: "BLOCKED" },
  { title: "Leaked vault token", attack: "token captured in transit", barrier: ["30 s, single-use, one record,", "one field, one action"], verdict: "LIMITED" },
];

const CARD_W = 270, CARD_H = 150;

const ThreatCard = ({ t, x, y }: { t: Threat; x: number; y: number }) => {
  const blocked = t.verdict === "BLOCKED", col = blocked ? GREEN : ORANGE;
  return (
    <g>
      <rect x={x} y={y} width={CARD_W} height={CARD_H} rx="10" className="box"/>
      <text x={x + 16} y={y + 26} className="t" style={{ fill: RED }}>{t.title}</text>
      <text x={x + 16} y={y + 48} className="lbl">{t.attack}</text>
      <path d={`M${x + 16} ${y + 60}H${x + CARD_W - 16}`} className="rule"/>
      <text x={x + 16} y={y + 82} className="code">{t.barrier[0]}</text>
      <text x={x + 16} y={y + 100} className="code">{t.barrier[1]}</text>
      <rect x={x + 16} y={y + 114} width="92" height="24" rx="12" style={{ fill: blocked ? "rgba(92,255,168,.12)" : "rgba(255,69,0,.12)", stroke: col }}/>
      <text x={x + 62} y={y + 130} textAnchor="middle" className="lbl" style={{ fill: col, fontWeight: 700 }}>{t.verdict}</text>
    </g>
  );
};

const ThreatCards = () => (
  <svg className="ch-svg" viewBox="0 0 900 420" role="img" aria-label="Six compromise scenarios, each with the barrier that stops or limits it">
    <Defs id="vc2"/>
    <text x="30" y="32" className="t" style={{ fill: CYAN }}>Browser: app.example.com vs vault.example.com</text>
    <text x="30" y="222" className="t" style={{ fill: ORANGE }}>Server: api.example.com and its data</text>
    {THREATS.map((t, i) => <ThreatCard key={t.title} t={t} x={30 + (i % 3) * 285} y={i < 3 ? 44 : 234}/>)}
    <text x="450" y="406" textAnchor="middle" className="lbl">Reveal also needs RequireAccess (auth_tags), a per-user rate limit, an audit log entry and step-up (password or passkey)</text>
  </svg>
);

export const VaultDiagrams = () => (
  <>
    <AnatomyPair />
    <ThreatCards />
  </>
);
