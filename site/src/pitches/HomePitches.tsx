/**
 * The five pitch slides on the home page deck, after the start slide: 1 the toolkit on a
 * deterministic backbone spine, 2 the architecture animation with its points, 5 a colonnade
 * with travelling floor and ceiling, 3 a deed of total
 * control that tilts with the pointer, 4 security ready as a key ring that swings.
 *
 * @module pitches/HomePitches
 * @example
 * ```tsx
 * <Deck>
 *   <Slide className="deck-start">...</Slide>
 *   <HomePitches />
 * </Deck>
 * ```
 */
import type { ReactNode } from "react";
import {
  ApiOutlined,
  AppstoreAddOutlined,
  CreditCardOutlined,
  GlobalOutlined,
  LockOutlined,
  MailOutlined,
  MobileOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Slide } from "../deck/Deck";
import { InlineSvg } from "./InlineSvg";
import { EVOLUTION, FOUNDATIONS, OWNERSHIP, SECURE, TOOLKIT } from "./content";
import { usePointerVars, vars } from "./shared";
import "./home_pitches.css";
import "./evolution_pitch.css";
import "./foundation_pitch.css";

const ICONS: ReactNode[] = [
  <LockOutlined />,
  <TeamOutlined />,
  <CreditCardOutlined />,
  <MailOutlined />,
  <GlobalOutlined />,
  <MobileOutlined />,
  <ApiOutlined />,
];

// 1: the deterministic backbone as a spine that draws in; each capability plugs into it
const Toolkit = () => (
  <Slide className="hp-spine" label="Comprehensive toolkit">
    <header>
      <h2 className="pitch-head">{TOOLKIT.headline}</h2>
    </header>
    <div className="hp-spine-body">
      <span className="hp-spine-line" aria-hidden="true" />
      {TOOLKIT.points.map((point, i) => (
        <div key={point} className={`hp-rib ${i % 2 ? "right" : "left"}`} style={vars({ "--i": i })}>
          <span className="hp-icon">{ICONS[i]}</span>
          <b>{point}</b>
        </div>
      ))}
    </div>
    <ul className="hp-spine-foot">
      <li className="backbone">{TOOLKIT.backbone}</li>
      <li className="easy">
        <AppstoreAddOutlined /> <b>{TOOLKIT.easy.split(":")[0]}</b>:{TOOLKIT.easy.slice(TOOLKIT.easy.indexOf(":") + 1)}
      </li>
    </ul>
  </Slide>
);

// 2: the architecture animation beside every point; EVOLUTIONARY slides behind as outline type
const [BEFORE, AFTER] = EVOLUTION.headline.split("EVOLUTIONARY");

const Evolution = () => (
  <Slide className="ev2-f" label="Evolutionary path">
    <span className="ev2-f-word" aria-hidden="true">
      EVOLUTIONARY
    </span>
    <h2 className="pitch-head ev2-head">
      {/* "Simple Start" lit like the green lamp of a traffic light */}
      <span className="ev2-go">{BEFORE.replace(" — ", "")}</span>
      {" — "}
      <em>EVOLUTIONARY</em>
      {AFTER}
    </h2>
    <div className="ev2-f-panes">
      <InlineSvg
        className="ev2-anim"
        src="./architecture_evolution.svg"
        label="Client - Server, then Clustered, then Cloud, Micro, or Dedicated Queues and APIs"
      />
      <ul className="ev2-points pane pitch-glass">
        {EVOLUTION.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  </Slide>
);

// 5: a colonnade you walk into as you scroll; floor and ceiling travel with the columns
const Foundations = () => (
  <Slide className="fo2-d" label="Strong foundations">
    <div className="fo2-hall" aria-hidden="true">
      <span className="fo2-floor" />
      <span className="fo2-ceiling" />
      {[0, 1, 2, 3, 4].map((depth) => (
        <span key={depth} className="fo2-pair" style={vars({ "--z": depth })}>
          <i />
          <i />
        </span>
      ))}
    </div>
    <div className="fo2-d-copy">
      <h2 className="pitch-head hot">{FOUNDATIONS.headline}</h2>
      <ol>
        {FOUNDATIONS.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ol>
    </div>
  </Slide>
);

// 3: every point as a clause on a deed that tilts with the pointer; a stamp lands as it centres
const Ownership = () => (
  <Slide className="hp-deed" label="Total control">
    <div className="hp-paper">
      <h2 className="pitch-head">{OWNERSHIP.headline}</h2>
      <ol>
        {OWNERSHIP.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ol>
      <span className="hp-stamp" aria-hidden="true">
        Yours
      </span>
    </div>
  </Slide>
);

// One ring of keys, fanned around its middle key
const KeyRing = ({ keys }: { keys: string[] }) => (
  <div className="hp-keyring">
    <span className="hp-hoop" />
    {keys.map((key, i) => (
      <span key={key} className="hp-key" style={vars({ "--k": i - (keys.length - 1) / 2 })}>
        <i />
        {key}
      </span>
    ))}
  </div>
);

// 4: the sign-in methods as keys on a ring, swinging with the pointer and the scroll
const Security = () => (
  <Slide className="hp-keys" label="Security ready">
    <div className="hp-keyrings" aria-hidden="true">
      <KeyRing keys={SECURE.keys} />
    </div>
    <div className="hp-keys-copy">
      <h2 className="pitch-head hot">{SECURE.headline}</h2>
      <ul>
        {SECURE.points.slice(0, 1).map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {/* the second point as a warning sign that swings with pointer and scroll */}
      <div className="hp-sign">
        <svg className="hp-triangle" viewBox="0 0 100 88" aria-hidden="true">
          <path d="M50 4 96 84H4Z" fill="#ffcc00" stroke="#ffcc00" strokeWidth="6" strokeLinejoin="round" />
          <rect x="44" y="30" width="12" height="32" rx="5" fill="#14141f" />
          <circle cx="50" cy="72" r="6.5" fill="#14141f" />
        </svg>
        <p className="hp-plate">{SECURE.points[1]}!</p>
      </div>
    </div>
    <div className="hp-keyrings" aria-hidden="true">
      <KeyRing keys={SECURE.vault} />
    </div>
    <div className="hp-tape" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i}>Caution</span>
      ))}
    </div>
  </Slide>
);

export const HomePitches = () => {
  usePointerVars();
  return (
    <>
      <Toolkit />
      <Evolution />
      <Ownership />
      <Security />
      <Foundations />
    </>
  );
};
