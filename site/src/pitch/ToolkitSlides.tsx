/**
 * TEMPORARY pitch 1 drafts, "Comprehensive toolkit": six layouts of the same pitch, each with its
 * own parallax (staggered bento rise, scroll-driven orbit, layered devices, opposing marquees,
 * a drawing backbone spine, a pointer-tilted 3D stack).
 *
 * @module pitch/ToolkitSlides
 * @example
 * ```tsx
 * <Deck><ToolkitSlides /></Deck>
 * ```
 */
import type { CSSProperties, ReactNode } from "react";
import {
  ApiOutlined,
  AppstoreAddOutlined,
  CreditCardOutlined,
  GlobalOutlined,
  LockOutlined,
  MailOutlined,
  MobileOutlined,
  NodeIndexOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Slide } from "../deck/Deck";
import { TOOLKIT } from "./content";
import "./toolkit.css";

const ICONS: ReactNode[] = [
  <LockOutlined />,
  <TeamOutlined />,
  <CreditCardOutlined />,
  <MailOutlined />,
  <GlobalOutlined />,
  <MobileOutlined />,
  <ApiOutlined />,
];

const { headline, lede, pillars, backbone, easy } = TOOLKIT;

const vars = (values: Record<string, number | string>) => values as CSSProperties;

const Tag = ({ children }: { children: string }) => <span className="layout-tag">{children}</span>;

// A: every pillar as a bento card; cards rise at staggered depths
const Bento = () => (
  <Slide className="tk-bento" label="Toolkit: bento">
    <header className="tk-bento-head">
      <p className="pitch-kicker">The toolkit</p>
      <h2 className="pitch-head">{headline}</h2>
      <p className="pitch-lede">{lede}</p>
    </header>
    <div className="tk-bento-grid">
      {pillars.map(({ name, line }, i) => (
        <article key={name} className="tk-card pitch-glass" style={vars({ "--i": i })}>
          <span className="tk-icon">{ICONS[i]}</span>
          <h3>{name}</h3>
          <p>{line}</p>
        </article>
      ))}
      <article className="tk-card tk-wide pitch-glass" style={vars({ "--i": 7 })}>
        <span className="tk-icon hot">
          <NodeIndexOutlined />
        </span>
        <h3>{backbone.name}</h3>
        <p>{backbone.line}</p>
      </article>
      <article className="tk-card tk-wide pitch-glass" style={vars({ "--i": 8 })}>
        <span className="tk-icon hot">
          <AppstoreAddOutlined />
        </span>
        <h3>{easy.name}</h3>
        <p>{easy.line}</p>
      </article>
    </div>
    <Tag>1A · Bento: staggered rise</Tag>
  </Slide>
);

// B: the capabilities orbit the deterministic backbone; scrolling turns the ring
const Orbit = () => (
  <Slide className="tk-orbit" label="Toolkit: orbit">
    <h2 className="pitch-head hot">{headline}</h2>
    <div className="tk-ring" style={vars({ "--n": pillars.length })}>
      <div className="tk-hub">
        <NodeIndexOutlined />
        <span>{backbone.name}</span>
      </div>
      {pillars.map(({ name }, i) => (
        <span key={name} className="tk-moon" style={vars({ "--i": i })}>
          {ICONS[i]}
          {name}
        </span>
      ))}
    </div>
    <p className="pitch-lede">{backbone.line}</p>
    <Tag>1B · Orbit: scroll turns the ring</Tag>
  </Slide>
);

// C: web, mobile and IoT as device layers at three depths, nudged by the pointer
const Devices = () => (
  <Slide className="tk-devices" label="Toolkit: devices">
    <div className="tk-devices-copy">
      <p className="pitch-kicker">One stack, every screen</p>
      <h2 className="pitch-head">{headline}</h2>
      <p className="pitch-lede">
        Authentication, accounts, billing and email are already wired into every surface.
      </p>
    </div>
    <div className="tk-device-stage" aria-hidden="true">
      <div className="tk-laptop" style={vars({ "--d": 0.25 })}>
        <span className="tk-screen">
          <b>Web</b>
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="tk-phone" style={vars({ "--d": 0.7 })}>
        <b>Mobile</b>
        <i />
        <i />
      </div>
      <div className="tk-chip" style={vars({ "--d": 1.2 })}>
        <b>IoT</b>
      </div>
    </div>
    <ul className="tk-device-list">
      {pillars.slice(4).map(({ name, line }) => (
        <li key={name}>
          <b>{name}</b> {line}
        </li>
      ))}
    </ul>
    <Tag>1C · Devices: layered depth + pointer</Tag>
  </Slide>
);

// D: two marquees of capabilities slide in opposite directions as you scroll past
const Marquee = () => {
  const words = [...pillars.map(({ name }) => name), backbone.name, easy.name];
  return (
    <Slide className="tk-marquee" label="Toolkit: marquee">
      <div className="tk-row tk-row-a" aria-hidden="true">
        {[...words, ...words].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
      <div className="tk-marquee-core">
        <h2 className="pitch-head">{headline}</h2>
        <p className="pitch-lede">{easy.line}.</p>
      </div>
      <div className="tk-row tk-row-b" aria-hidden="true">
        {[...words, ...words].reverse().map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
      <Tag>1D · Marquee: opposing scroll scrub</Tag>
    </Slide>
  );
};

// E: the deterministic backbone as a spine that draws in; every capability plugs into it
const Spine = () => (
  <Slide className="tk-spine" label="Toolkit: backbone">
    <header>
      <h2 className="pitch-head">{headline}</h2>
      <p className="pitch-lede">
        <b>{backbone.name}.</b> {backbone.line}.
      </p>
    </header>
    <div className="tk-spine-body">
      <span className="tk-spine-line" aria-hidden="true" />
      {pillars.map(({ name, line }, i) => (
        <div key={name} className={`tk-rib ${i % 2 ? "right" : "left"}`} style={vars({ "--i": i })}>
          <span className="tk-icon">{ICONS[i]}</span>
          <span>
            <b>{name}</b>
            <small>{line}</small>
          </span>
        </div>
      ))}
    </div>
    <p className="tk-spine-foot">
      <AppstoreAddOutlined /> {easy.name}: {easy.line}
    </p>
    <Tag>1E · Spine: draws in, ribs slide out</Tag>
  </Slide>
);

// F: plug-and-play as a 3D stack of cards that tilts with the pointer and opens with scroll
const Stack = () => (
  <Slide className="tk-stack" label="Toolkit: stack">
    <div className="tk-stack-scene" aria-hidden="true">
      {[...pillars].reverse().map(({ name }, i) => (
        <span key={name} className="tk-sheet" style={vars({ "--z": i + 1 })}>
          {name}
        </span>
      ))}
    </div>
    <div className="tk-stack-copy">
      <p className="pitch-kicker">{easy.name}</p>
      <h2 className="pitch-head hot">{headline}</h2>
      <p className="pitch-lede">
        {easy.line}. A {backbone.name.toLowerCase()} keeps it fast, reliable and low-token.
      </p>
      <code className="tk-cmd">immutable -add_payments</code>
    </div>
    <Tag>1F · Stack: 3D pointer tilt + scroll spread</Tag>
  </Slide>
);

export const ToolkitSlides = () => (
  <>
    <Bento />
    <Orbit />
    <Devices />
    <Marquee />
    <Spine />
    <Stack />
  </>
);
