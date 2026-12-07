/**
 * The Channels diagram, labelled from the generated channel (gen_phx_channel.ts,
 * gen_react_channel.ts): every client joins topic "chat:lobby", a push of "message" is broadcast
 * to every joined client, and a push of "ping" gets a reply to that client only.
 *
 * @module docs/pages/ChannelsDiagram
 * @example
 * ```tsx
 * <ChannelsDiagram />
 * ```
 */
export const ChannelsDiagram = () => (
    <svg className="ch-svg" viewBox="0 0 900 450" role="img" aria-label="Phoenix Channels">
        <defs>
          <marker id="ch-hc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L9 5 0 9z" fill="#61dafb"/></marker>
          <marker id="ch-ho" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="#ff4500"/></marker>
          <marker id="ch-hp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="#b300ff"/></marker>
          <marker id="ch-hm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5 0 9z" fill="rgba(230,251,255,.6)"/></marker>
          <symbol id="ch-dev" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></g></symbol>
          <symbol id="ch-srv" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 6.5h.01M7 17.5h.01"/></g></symbol>
          <symbol id="ch-hash" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M9 3L7 21M17 3l-2 18M4 8.5h17M3 15.5h17"/></g></symbol>
        </defs>
    
        {/* Server: ChatChannel */}
        <g color="#ff4500">
          <rect x="30" y="40" width="380" height="240" rx="14" className="box o"/>
          <use href="#ch-srv" x="46" y="54" width="20" height="20"/>
          <text x="74" y="69" className="t">Channel</text>
          <path d="M30 84H410" className="rule"/>
        </g>
        <g color="#b300ff">
          <rect x="50" y="98" width="340" height="160" rx="10" className="box p"/>
          <use href="#ch-hash" x="62" y="110" width="18" height="18"/>
          <text x="86" y="124" className="t mono">{`topic "chat:lobby"`}</text>
        </g>
        <text x="66" y="170" className="code mono">{`handle_in("message", %{"body" => body})`}</text>
        <text x="82" y="186" className="code mono" style={{ fill: "#61dafb" }}>{`broadcast!(socket, "message", %{body: body})`}</text>
        <text x="66" y="220" className="code mono">{`handle_in("ping", payload)`}</text>
        <text x="82" y="236" className="code mono" style={{ fill: "#d27bff" }}>{`{:reply, {:ok, payload}, socket}`}</text>
    
        {/* Clients */}
        <g color="#61dafb">
          <rect x="660" y="30" width="210" height="62" rx="10" className="box c"/><use href="#ch-dev" x="674" y="40" width="22" height="22"/><text x="704" y="56" className="t">Client A</text><text x="674" y="80" className="lbl mono">useChatChannel(topic)</text>
          <rect x="660" y="130" width="210" height="62" rx="10" className="box c"/><use href="#ch-dev" x="674" y="140" width="22" height="22"/><text x="704" y="156" className="t">Client B</text><text x="674" y="180" className="lbl mono">{`channel.on("message", ...)`}</text>
          <rect x="660" y="230" width="210" height="62" rx="10" className="box c"/><use href="#ch-dev" x="674" y="240" width="22" height="22"/><text x="704" y="256" className="t">Client C</text><text x="674" y="280" className="lbl mono">{`channel.on("message", ...)`}</text>
          <rect x="660" y="330" width="210" height="62" rx="10" className="box c"/><use href="#ch-dev" x="674" y="340" width="22" height="22"/><text x="704" y="356" className="t">Client D</text><text x="674" y="380" className="lbl mono">{`channel.on("message", ...)`}</text>
        </g>
    
        {/* join: every client joins the topic; the joins merge into one line */}
        <path d="M656 44 C610 44 610 130 590 130" className="join"/>
        <path d="M656 144 C615 144 615 130 590 130" className="join"/>
        <path d="M656 244 C615 244 615 130 590 130" className="join"/>
        <path d="M656 344 C612 344 612 130 590 130" className="join"/>
        <circle cx="590" cy="130" r="3.5" fill="rgba(230,251,255,.6)"/>
        <path d="M590 130 H414" className="join" markerEnd="url(#ch-hm)"/>
        <text x="440" y="148" className="lbl mono">join</text>
    
        {/* push "message" from Client A */}
        <path d="M656 60 C540 60 470 190 414 172" className="push" markerEnd="url(#ch-ho)"/>
        <text x="560" y="52" textAnchor="middle" className="lbl mono">push(message)</text>
    
        {/* broadcast!: one trunk, splits to every joined client */}
        <path d="M410 186 H560" className="bc"/>
        <circle cx="560" cy="186" r="4.5" fill="#61dafb"/>
        <path d="M560 186 C600 186 600 75 656 75" className="bc" markerEnd="url(#ch-hc)"/>
        <path d="M560 186 C600 186 600 175 656 175" className="bc" markerEnd="url(#ch-hc)"/>
        <path d="M560 186 C600 186 600 275 656 275" className="bc" markerEnd="url(#ch-hc)"/>
        <path d="M560 186 C600 186 600 375 656 375" className="bc" markerEnd="url(#ch-hc)"/>
        <text x="440" y="204" className="lbl mono" style={{ fill: "#61dafb" }}>broadcast message</text>
    
        {/* ping push and reply, Client D only */}
        <path d="M656 360 C560 360 480 260 414 222" className="push" markerEnd="url(#ch-ho)"/>
        <path d="M410 238 C470 260 560 392 656 386" className="reply" markerEnd="url(#ch-hp)"/>
        <text x="528" y="302" className="lbl mono">push(ping)</text>
        <text x="470" y="400" className="lbl mono" style={{ fill: "#d27bff" }}>{`{:reply, {:ok, payload}}`}</text>
    
        {/* legend */}
        <g transform="translate(40 425)">
          <path d="M0 -4h24" className="join"/><text x="30" y="0" className="lbl">join topic</text>
          <path d="M120 -4h24" className="push"/><text x="150" y="0" className="lbl">push (client to server)</text>
          <path d="M300 -4h24" className="bc"/><text x="330" y="0" className="lbl">broadcast (server to every joined client)</text>
          <path d="M590 -4h24" className="reply"/><text x="620" y="0" className="lbl">reply (server to the pushing client)</text>
        </g>
      </svg>
);
