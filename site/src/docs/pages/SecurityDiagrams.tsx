/**
 * The drawn diagrams on the Authentication & Security docs page: where a key's value comes from,
 * isolated releases, sign-in paths, how a request is granted, and the refresh token lifecycle.
 *
 * @module docs/pages/SecurityDiagrams
 * @example
 * ```tsx
 * <KeySourceDiagram />
 * ```
 */

const CYAN = "#61dafb",
  ORANGE = "#ff4500",
  PURPLE = "#b300ff",
  MUTED = "rgba(230,251,255,.6)",
  DIM = "rgba(230,251,255,.4)",
  RED = "#ff5c7a";

const Defs = ({ id }: { id: string }) => (
  <defs>
    <marker id={`${id}-hc`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L9 5 0 9z" fill="#61dafb"/></marker>
    <marker id={`${id}-ho`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="#ff4500"/></marker>
    <marker id={`${id}-hp`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="#b300ff"/></marker>
    <marker id={`${id}-hm`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="rgba(230,251,255,.6)"/></marker>
  </defs>
);

const KeyFlow = () => (
  <svg className="ch-svg" viewBox="0 0 900 330" role="img" aria-label="A key's value is taken from the config file, then Infisical, then an environment variable outside prod">
    <Defs id="kf"/>
    <text x="450" y="28" textAnchor="middle" className="t">First source with a value wins</text>
    <path d="M30 40H870" className="rule"/>

    <rect x="30" y="70" width="230" height="80" rx="10" className="box o"/>
    <text x="145" y="96" textAnchor="middle" className="t">1  Value in the file</text>
    <text x="145" y="118" textAnchor="middle" className="code mono">email: [api_key: "..."]</text>
    <text x="145" y="138" textAnchor="middle" className="lbl">config/&lt;env&gt;/external_service_keys</text>

    <rect x="335" y="70" width="230" height="80" rx="10" className="box p"/>
    <text x="450" y="96" textAnchor="middle" className="t">2  Infisical secret</text>
    <text x="450" y="118" textAnchor="middle" className="code mono">EMAIL_API_KEY</text>
    <text x="450" y="138" textAnchor="middle" className="lbl">&lt;GROUP&gt;_&lt;KEY&gt;, at compile time</text>

    <rect x="640" y="70" width="230" height="80" rx="10" className="box c"/>
    <text x="755" y="96" textAnchor="middle" className="t">3  Env variable</text>
    <text x="755" y="118" textAnchor="middle" className="code mono">EMAIL_API_KEY</text>
    <text x="755" y="138" textAnchor="middle" className="lbl">allow_env_keys: true (not prod)</text>

    <path d="M262 110H331" className="join" markerEnd="url(#kf-hm)"/>
    <text x="297" y="102" textAnchor="middle" className="lbl">blank</text>
    <path d="M567 110H588" className="join"/>
    <path d="M602 100L614 110 602 120 590 110z" fill="#121a33" stroke={ORANGE} strokeWidth="1.4"/>
    <path d="M616 110H636" className="join" markerEnd="url(#kf-hm)"/>
    <text x="602" y="90" textAnchor="middle" className="lbl">blank, not prod</text>
    <text x="602" y="172" textAnchor="middle" className="lbl" style={{ fill: ORANGE }}>prod: stops here</text>

    <path d="M145 152V226" className="push" markerEnd="url(#kf-ho)"/>
    <path d="M450 152V226" className="reply" markerEnd="url(#kf-hp)"/>
    <path d="M755 152V226" className="bc" markerEnd="url(#kf-hc)"/>
    <text x="155" y="196" className="lbl">set</text>
    <text x="460" y="196" className="lbl">found</text>
    <text x="765" y="196" className="lbl">found</text>

    <rect x="30" y="232" width="840" height="40" rx="10" className="box c"/>
    <text x="450" y="257" textAnchor="middle" className="t">Value compiled into the release</text>

    <text x="450" y="306" textAnchor="middle" className="lbl">Infisical login: dev signs in through the browser; servers use INFISICAL_CLIENT_ID, INFISICAL_CLIENT_SECRET, INFISICAL_PROJECT_ID</text>
  </svg>
);

const Env = ({ x, y, on, text }: { x: number; y: number; on: boolean; text: string }) => (
  <text x={x} y={y} className="lbl mono" style={on ? { fill: CYAN } : { fill: DIM, textDecoration: "line-through" }}>{on ? "+ " : "- "}{text}</text>
);

const Container = ({ x, title, sub, envs }: { x: number; title: string; sub: string; envs: [boolean, string][] }) => (
  <g>
    <rect x={x} y="190" width="190" height="124" rx="10" className="box c"/>
    <text x={x + 95} y="212" textAnchor="middle" className="t">{title}</text>
    <text x={x + 95} y="229" textAnchor="middle" className="lbl">{sub}</text>
    {envs.map(([on, text], i) => <Env key={text} x={x + 14} y={252 + i * 19} on={on} text={text}/>)}
  </g>
);

const IsoPipeline = () => (
  <svg className="ch-svg" viewBox="0 0 900 470" role="img" aria-label="One umbrella project built into one release per component, each container receiving only its own secrets and database">
    <Defs id="ip"/>
    <rect x="30" y="20" width="840" height="76" rx="10" className="box o"/>
    <text x="50" y="42" className="t">Umbrella project</text>
    {([["web", 50, 110], ["api", 170, 110], ["worker", 290, 130], ["accounts_db", 430, 150], ["jobs_db", 590, 130]] as [string, number, number][]).map(([name, x, w]) => (
      <g key={name}>
        <rect x={x} y="56" width={w} height="28" rx="6" className="box p"/>
        <text x={x + w / 2} y="74" textAnchor="middle" className="code mono">{name}</text>
      </g>
    ))}
    <text x="735" y="74" className="lbl">component apps</text>

    <path d="M450 98V182" className="push" markerEnd="url(#ip-ho)"/>
    <text x="462" y="140" className="code mono">mix release &lt;component&gt;</text>
    <text x="462" y="158" className="lbl">one release, one container each</text>

    <Container x={75} title="web" sub="UI endpoint" envs={[[true, "SECRET_KEY_BASE"], [false, "accounts DB"], [false, "jobs DB"]]}/>
    <Container x={355} title="api" sub="api endpoint + accounts_db" envs={[[true, "SECRET_KEY_BASE"], [true, "accounts DB"], [false, "jobs DB"]]}/>
    <Container x={635} title="worker" sub="queue by id + jobs_db" envs={[[false, "SECRET_KEY_BASE"], [false, "accounts DB"], [true, "jobs DB"]]}/>

    <rect x="320" y="372" width="260" height="50" rx="10" className="box p"/>
    <text x="450" y="393" textAnchor="middle" className="t">Postgres: accounts</text>
    <text x="450" y="411" textAnchor="middle" className="lbl">own service + volume</text>
    <rect x="600" y="372" width="260" height="50" rx="10" className="box p"/>
    <text x="730" y="393" textAnchor="middle" className="t">Postgres: jobs</text>
    <text x="730" y="411" textAnchor="middle" className="lbl">own service + volume</text>

    <path d="M450 316V368" className="bc" markerEnd="url(#ip-hc)"/>
    <path d="M730 316V368" className="bc" markerEnd="url(#ip-hc)"/>

    <g transform="translate(30 456)">
      <text x="0" y="0" className="lbl mono" style={{ fill: CYAN }}>+ received</text>
      <text x="90" y="0" className="lbl mono" style={{ fill: DIM, textDecoration: "line-through" }}>- absent</text>
      <text x="170" y="0" className="lbl">Each DB connection is its own group: host, user, password, name, TLS CA. Example components shown.</text>
    </g>
  </svg>
);

const SignInHub = () => (
  <svg className="ch-svg" viewBox="0 0 900 420" role="img" aria-label="Hub view: every provider and method points at one central second-factor gate, which opens a session">
    <Defs id="sh"/>
    {["google", "github", "microsoft", "discord", "linkedin", "x", "facebook"].map((p, i) => (
      <g key={p}>
        <rect x="30" y={30 + i * 40} width="120" height="28" rx="14" className="box c"/>
        <text x="90" y={49 + i * 40} textAnchor="middle" className="code mono">{p}</text>
        <path d={`M152 ${44 + i * 40} L218 164`} className="join"/>
      </g>
    ))}
    <rect x="220" y="144" width="110" height="40" rx="10" className="box c"/>
    <text x="275" y="169" textAnchor="middle" className="t">OAuth</text>
    <rect x="220" y="44" width="150" height="48" rx="10" className="box c"/>
    <text x="295" y="65" textAnchor="middle" className="t">Password</text>
    <text x="295" y="82" textAnchor="middle" className="lbl mono">PBKDF2</text>
    <rect x="220" y="240" width="150" height="48" rx="10" className="box c"/>
    <text x="295" y="261" textAnchor="middle" className="t">Passkey</text>
    <text x="295" y="278" textAnchor="middle" className="lbl mono">WebAuthn</text>

    <path d="M372 70 C420 90 440 130 455 150" className="bc" markerEnd="url(#sh-hc)"/>
    <path d="M332 164H432" className="bc" markerEnd="url(#sh-hc)"/>
    <path d="M372 262 C420 240 440 200 455 180" className="bc" markerEnd="url(#sh-hc)"/>

    <circle cx="510" cy="165" r="74" className="box o"/>
    <text x="510" y="150" textAnchor="middle" className="t" style={{ fill: ORANGE }}>2FA gate</text>
    <text x="510" y="170" textAnchor="middle" className="lbl">TOTP or</text>
    <text x="510" y="185" textAnchor="middle" className="lbl">emailed code</text>
    <text x="510" y="262" textAnchor="middle" className="lbl">requirement configurable per account,</text>
    <text x="510" y="278" textAnchor="middle" className="lbl">subaccount, or app-wide (require_2fa)</text>

    <path d="M586 165H690" className="push" markerEnd="url(#sh-ho)"/>
    <rect x="694" y="135" width="176" height="60" rx="10" className="box p"/>
    <text x="782" y="170" textAnchor="middle" className="t">Session</text>
    <text x="782" y="215" textAnchor="middle" className="lbl">sign out everywhere ends all</text>

    <path d="M30 320H870" className="rule"/>
    <text x="30" y="344" className="t" style={{ fill: PURPLE }}>Locked out?</text>
    <text x="30" y="368" className="code">recovery codes · email password reset · account recovery</text>
    <path d="M440 364 C470 364 480 300 490 244" className="reply" markerEnd="url(#sh-hp)"/>
    <text x="30" y="396" className="lbl">recovery returns to the same gate, never around it</text>
  </svg>
);

const GrantTables = () => {
  const row = (y: number, cells: string[], xs: number[], ok?: string) => (
    <g>
      {cells.map((c, i) => <text key={i} x={xs[i]} y={y} className="code mono">{c}</text>)}
      {ok && <text x={400} y={y} className="code" style={{ fill: ok === "match" ? CYAN : MUTED }}>{ok}</text>}
    </g>
  );
  return (
    <svg className="ch-svg" viewBox="0 0 900 400" role="img" aria-label="The user_access and group_tags tables checked row by row against RequireAccess billing and finance_team">
      <Defs id="gt"/>
      <rect x="20" y="20" width="860" height="40" rx="10" className="box o"/>
      <text x="450" y="45" textAnchor="middle" className="code mono">plug RequireAccess, [:billing, :finance_team]   →   Accounts.user_has_access?</text>

      <text x="30" y="92" className="t">user_access</text>
      <rect x="20" y="102" width="520" height="110" rx="10" className="box c"/>
      {row(126, ["user", "tag", "group"], [36, 140, 250])}
      <text x="400" y="126" className="lbl">for this route</text>
      <path d="M30 136H530" className="rule"/>
      {row(160, ["Alice", "billing", "finance_team"], [36, 140, 250], "match")}
      {row(192, ["Auditor", "reports", "—"], [36, 140, 250], "no match")}

      <text x="580" y="92" className="t">group_tags</text>
      <rect x="570" y="102" width="310" height="110" rx="10" className="box p"/>
      {row(126, ["group", "tag"], [586, 730])}
      <path d="M580 136H870" className="rule"/>
      {row(160, ["finance_team", "billing"], [586, 730])}
      {row(192, ["finance_team", "reports"], [586, 730])}
      <path d="M520 156 C545 156 550 156 566 156" className="reply" markerEnd="url(#gt-hp)"/>

      <text x="30" y="246" className="lbl">A row matches when its tag is in the list or its group is in the list, and it is a direct grant</text>
      <text x="30" y="262" className="lbl">(no group) or that group still carries the tag in group_tags.</text>

      {[["no current_user", "401 Not authenticated", PURPLE], ["no matching row", "403 Forbidden", PURPLE], ["a row matches", "controller / SSE stream runs", ORANGE]].map(([w, r, col], i) => (
        <g key={w}>
          <rect x={20 + i * 290} y="290" width="270" height="64" rx="10" className="box" style={{ stroke: col }}/>
          <text x={155 + i * 290} y="315" textAnchor="middle" className="lbl">{w}</text>
          <text x={155 + i * 290} y="337" textAnchor="middle" className="t" style={{ fill: col === ORANGE ? ORANGE : "#d27bff" }}>{r}</text>
        </g>
      ))}
      <text x="30" y="384" className="lbl">Alice → controller. Auditor → 403. Signed out → 401.</text>
    </svg>
  );
};

const TokenStates = () => (
  <svg className="ch-svg" viewBox="0 0 900 400" role="img" aria-label="State machine of a refresh token: active, consumed in grace, consumed, family revoked">
    <Defs id="tm"/>
    <circle cx="50" cy="150" r="8" fill={CYAN}/>
    <path d="M58 150H122" className="bc" markerEnd="url(#tm-hc)"/>
    <text x="90" y="138" textAnchor="middle" className="lbl">sign-in</text>

    <rect x="126" y="115" width="170" height="70" rx="35" className="box o"/>
    <text x="211" y="146" textAnchor="middle" className="t">Active</text>
    <text x="211" y="164" textAnchor="middle" className="lbl">in refresh cookie</text>

    <rect x="420" y="115" width="190" height="70" rx="35" className="box p"/>
    <text x="515" y="146" textAnchor="middle" className="t">Consumed · grace</text>
    <text x="515" y="164" textAnchor="middle" className="lbl">first 30 s</text>

    <rect x="700" y="115" width="170" height="70" rx="35" className="box" style={{ stroke: "rgba(230,251,255,.45)" }}/>
    <text x="785" y="146" textAnchor="middle" className="t">Consumed</text>
    <text x="785" y="164" textAnchor="middle" className="lbl">must never return</text>

    <rect x="660" y="290" width="210" height="76" rx="12" className="box" style={{ stroke: RED, fill: "rgba(255,92,122,.12)" }}/>
    <text x="765" y="320" textAnchor="middle" className="t" style={{ fill: RED }}>Family revoked</text>
    <text x="765" y="340" textAnchor="middle" className="lbl">cookies max_age 0</text>
    <text x="765" y="355" textAnchor="middle" className="lbl">signed out on every device</text>

    <path d="M296 150H416" className="push" markerEnd="url(#tm-ho)"/>
    <text x="356" y="128" textAnchor="middle" className="lbl mono">POST /api/users/token</text>
    <text x="356" y="142" textAnchor="middle" className="lbl">rotate</text>

    <path d="M470 115 C450 60 580 60 560 113" className="reply" markerEnd="url(#tm-hp)"/>
    <text x="515" y="56" textAnchor="middle" className="lbl">parallel refresh → 409, client retries once</text>

    <path d="M610 150H696" className="join" markerEnd="url(#tm-hm)"/>
    <text x="653" y="140" textAnchor="middle" className="lbl">30 s pass</text>

    <path d="M785 185V286" style={{ fill: "none", stroke: RED, strokeWidth: 1.8 }} markerEnd="url(#tm-hm)"/>
    <text x="795" y="240" className="lbl" style={{ fill: RED }}>replayed</text>

    <path d="M515 185 C515 260 260 260 220 189" className="bc" markerEnd="url(#tm-hc)"/>
    <text x="370" y="270" textAnchor="middle" className="lbl">successor R(n+1) starts Active, same family</text>

    <text x="30" y="390" className="lbl">Access cookie (PASETO v4.public, Ed25519, 15 min) is reissued on every rotation; neither cookie is readable by JavaScript.</text>
  </svg>
);

export {
  KeyFlow as KeySourceDiagram,
  IsoPipeline as IsolationDiagram,
  SignInHub as SignInDiagram,
  GrantTables as AccessDiagram,
  TokenStates as TokenLifecycleDiagram,
};
