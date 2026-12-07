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
      <li>
        <AppstoreAddOutlined /> {TOOLKIT.easy}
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
      {BEFORE}
      <em>EVOLUTIONARY</em>
      {AFTER}
    </h2>
    <div className="ev2-f-panes">
      <img
        className="ev2-anim"
        src="./architecture_evolution.svg"
        alt="Client - Server, then Clustered, then Cloud, Micro, or Dedicated Queues and APIs"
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

// 4: the sign-in methods as keys on a ring, swinging with the pointer and the scroll
const Security = () => (
  <Slide className="hp-keys" label="Security ready">
    <div className="hp-keyring" aria-hidden="true">
      <span className="hp-hoop" />
      {SECURE.keys.map((key, i) => (
        <span key={key} className="hp-key" style={vars({ "--k": i - 1.5 })}>
          <i />
          {key}
        </span>
      ))}
    </div>
    <div className="hp-keys-copy">
      <h2 className="pitch-head hot">{SECURE.headline}</h2>
      <ul>
        {SECURE.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  </Slide>
);

// Warning: the sign swings in on its post while caution tape drifts across in both directions
const WARNING = "Stop sharing env secrets in Slack!";

const Warning = () => (
  <Slide className="hp-warn" label="Warning">
    <div className="hp-tape a" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i}>Caution</span>
      ))}
    </div>
    <div className="hp-tape b" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i}>Caution</span>
      ))}
    </div>
    <div className="hp-sign">
      <span className="hp-triangle" aria-hidden="true">
        !
      </span>
      <h2 className="hp-plate">{WARNING}</h2>
      <span className="hp-post" aria-hidden="true" />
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
      <Warning />
      <Foundations />
    </>
  );
};
