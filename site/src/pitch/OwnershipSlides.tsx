/**
 * TEMPORARY pitch 3 drafts, "Full ownership": six layouts of the same pitch, each with its own
 * parallax (counter-drifting columns, an app that travels between hosts, a chain that breaks as
 * you arrive, adapters sliding past a socket, a $0 price behind a rising receipt, a deed that
 * tilts with the pointer under a stamp that lands).
 *
 * @module pitch/OwnershipSlides
 * @example
 * ```tsx
 * <Deck><OwnershipSlides /></Deck>
 * ```
 */
import type { CSSProperties } from "react";
import { CloudOutlined, DesktopOutlined, HddOutlined } from "@ant-design/icons";
import { Slide } from "../deck/Deck";
import { OWNERSHIP } from "./content";
import "./ownership.css";

const { headline, lede, pillars } = OWNERSHIP;

const vars = (values: Record<string, number | string>) => values as CSSProperties;

const Tag = ({ children }: { children: string }) => <span className="layout-tag">{children}</span>;

// A: all four pillars, numbered, in two columns drifting against each other
const Quad = () => (
  <Slide className="ow-quad" label="Ownership: four columns">
    <header>
      <h2 className="pitch-head">{headline}</h2>
      <p className="pitch-lede">{lede}</p>
    </header>
    <div className="ow-cols">
      {[0, 1].map((col) => (
        <div key={col} className="ow-col" style={vars({ "--dir": col ? -1 : 1 })}>
          {pillars.slice(col * 2, col * 2 + 2).map(({ name, line }, i) => (
            <article key={name}>
              <span className="ow-num">0{col * 2 + i + 1}</span>
              <h3>{name}</h3>
              <p>{line}</p>
            </article>
          ))}
        </div>
      ))}
    </div>
    <Tag>3A · Columns: counter-drift</Tag>
  </Slide>
);

// B: the same app travels local → cloud → self-hosted as you scroll through
const Anywhere = () => {
  const hosts = [
    ["Local", <DesktopOutlined />],
    ["Cloud", <CloudOutlined />],
    ["Self-hosted", <HddOutlined />],
  ] as const;
  return (
    <Slide className="ow-anywhere" label="Ownership: run anywhere">
      <h2 className="pitch-head hot">{headline}</h2>
      <div className="ow-hosts">
        {hosts.map(([name, icon]) => (
          <div key={name} className="ow-host">
            <span className="ow-host-icon">{icon}</span>
            <b>{name}</b>
          </div>
        ))}
        <span className="ow-app" aria-hidden="true">
          your app
        </span>
      </div>
      <p className="pitch-lede">
        <b>{pillars[0].name}.</b> {pillars[0].line}. Move it whenever you like.
      </p>
      <Tag>3B · Anywhere: scroll carries the app between hosts</Tag>
    </Slide>
  );
};

// C: vendor lock-in as a chain that snaps apart as the slide centres
const Chain = () => (
  <Slide className="ow-chain" label="Ownership: no lock-in">
    <div className="ow-links" aria-hidden="true">
      <span className="ow-half left">
        <i />
        <i />
        <i />
      </span>
      <span className="ow-half right">
        <i />
        <i />
        <i />
      </span>
    </div>
    <h2 className="pitch-head">{headline}</h2>
    <p className="pitch-lede">
      <b>{pillars[1].name}.</b> {pillars[1].line}.
    </p>
    <Tag>3C · Chain: snaps apart as you arrive</Tag>
  </Slide>
);

// D: one socket in your app, any provider behind it: adapters slide past at scroll speed
const Adapter = () => {
  const providers = ["Stripe", "PayPal", "Mailgun", "SES", "S3", "Local disk", "Postgres", "SQLite"];
  return (
    <Slide className="ow-adapter" label="Ownership: adapters">
      <div className="ow-socket-stage" aria-hidden="true">
        <span className="ow-socket">Your app</span>
        <span className="ow-plugs">
          {[...providers, ...providers].map((p, i) => (
            <i key={i}>{p}</i>
          ))}
        </span>
      </div>
      <div className="ow-adapter-copy">
        <p className="pitch-kicker">{pillars[2].name}</p>
        <h2 className="pitch-head">{headline}</h2>
        <p className="pitch-lede">{pillars[2].line}: payments, mail, storage and databases all plug in the same way.</p>
      </div>
      <Tag>3D · Adapter: providers slide past one socket</Tag>
    </Slide>
  );
};

// E: free and open source: a huge $0 sinks behind a receipt that rises into view
const Receipt = () => {
  const lines = [
    ["Framework", "$0"],
    ["Generators", "$0"],
    ["License", "open source"],
    ["Your ADE", "your choice"],
    ["Hosting", "your choice"],
  ];
  return (
    <Slide className="ow-receipt" label="Ownership: free">
      <span className="ow-zero" aria-hidden="true">
        $0
      </span>
      <div className="ow-receipt-copy">
        <h2 className="pitch-head hot">{headline}</h2>
        <p className="pitch-lede">
          <b>{pillars[3].name}.</b> {pillars[3].line}.
        </p>
      </div>
      <div className="ow-slip" aria-hidden="true">
        <b>RECEIPT</b>
        {lines.map(([item, price]) => (
          <span key={item}>
            {item}
            <em>{price}</em>
          </span>
        ))}
        <span className="ow-total">
          Owned by<em>you</em>
        </span>
      </div>
      <Tag>3E · Receipt: background sinks, slip rises</Tag>
    </Slide>
  );
};

// F: every pillar as a clause on a deed that tilts with the pointer; a stamp lands as it centres
const Deed = () => (
  <Slide className="ow-deed" label="Ownership: deed">
    <div className="ow-paper">
      <p className="pitch-kicker">Deed of ownership</p>
      <h2 className="pitch-head">{headline}</h2>
      <ol>
        {pillars.map(({ name, line }) => (
          <li key={name}>
            <b>{name}.</b> {line}.
          </li>
        ))}
      </ol>
      <span className="ow-stamp" aria-hidden="true">
        Yours
      </span>
    </div>
    <Tag>3F · Deed: pointer tilt, stamp zoom</Tag>
  </Slide>
);

export const OwnershipSlides = () => (
  <>
    <Quad />
    <Anywhere />
    <Chain />
    <Adapter />
    <Receipt />
    <Deed />
  </>
);
