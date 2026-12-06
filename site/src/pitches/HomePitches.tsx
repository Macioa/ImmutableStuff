/**
 * The five pitch slides on the home page deck, after the start slide: 1 the toolkit on a
 * deterministic backbone spine, 2 and 5 blank until their designs are picked, 3 a deed of total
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
import { OWNERSHIP, SECURE, TOOLKIT } from "./content";
import { usePointerVars, vars } from "./shared";
import "./home_pitches.css";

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

// 2 and 5: blank until a design is picked from their selection page
const Placeholder = ({ label }: { label: string }) => (
  <Slide className="hp-placeholder" label={label}>
    {null}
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

export const HomePitches = () => {
  usePointerVars();
  return (
    <>
      <Toolkit />
      <Placeholder label="Evolutionary path (design pending)" />
      <Ownership />
      <Security />
      <Placeholder label="Strong foundations (design pending)" />
    </>
  );
};
