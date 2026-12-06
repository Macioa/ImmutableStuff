/**
 * TEMPORARY pitch 4 drafts, "Secure": six layouts of the same pitch, each with its own parallax
 * (shield rings scaling at different depths, a vault door turned by scroll, a Slack secret
 * redacted as you arrive, tenant floors sliding apart, a PASETO token resolving from blur, keys
 * swinging with pointer and scroll).
 *
 * @module pitch/SecureSlides
 * @example
 * ```tsx
 * <Deck><SecureSlides /></Deck>
 * ```
 */
import type { CSSProperties } from "react";
import { LockFilled } from "@ant-design/icons";
import { Slide } from "../deck/Deck";
import { SECURE } from "./content";
import "./secure.css";

const { headline, lede, methods, practices, pillars } = SECURE;

const vars = (values: Record<string, number | string>) => values as CSSProperties;

const Tag = ({ children }: { children: string }) => <span className="layout-tag">{children}</span>;

// A: every layer of protection as a ring around the lock; the rings expand at their own depths
const Rings = () => {
  const rings = [...practices, ...methods];
  return (
    <Slide className="se-rings" label="Secure: rings">
      <div className="se-rings-copy">
        <h2 className="pitch-head hot">{headline}</h2>
        <p className="pitch-lede">{lede}</p>
        <ul>
          {pillars.map(({ name, line }) => (
            <li key={name}>
              <b>{name}.</b> {line}.
            </li>
          ))}
        </ul>
      </div>
      <div className="se-target" aria-hidden="true">
        {rings.map((ring, i) => (
          <span key={ring} className="se-ring" style={vars({ "--i": i, "--n": rings.length })}>
            <em>{ring}</em>
          </span>
        ))}
        <LockFilled className="se-lock" />
      </div>
      <Tag>4A · Rings: each layer scales at its own depth</Tag>
    </Slide>
  );
};

// B: a vault door that turns as you scroll, with the sign-in methods as its bolts
const Vault = () => (
  <Slide className="se-vault" label="Secure: vault">
    <div className="se-door" aria-hidden="true">
      {methods.map((m, i) => (
        <span key={m} className="se-bolt" style={vars({ "--i": i })}>
          {m}
        </span>
      ))}
      <span className="se-wheel" />
    </div>
    <div className="se-vault-copy">
      <h2 className="pitch-head">{headline}</h2>
      <p className="pitch-lede">
        <b>{pillars[0].name}.</b> {pillars[0].line}.
      </p>
    </div>
    <Tag>4B · Vault: scroll turns the door</Tag>
  </Slide>
);

// C: the secret pasted in Slack gets redacted as the slide centres
const Redact = () => (
  <Slide className="se-redact" label="Secure: secrets">
    <h2 className="pitch-head">{headline}</h2>
    <div className="se-chat pitch-glass" aria-hidden="true">
      <p>
        <b>dev-1</b> anyone have the prod env?
      </p>
      <p>
        <b>dev-2</b> here you go:
        <code>
          STRIPE_SECRET=<span className="se-secret">sk_live_51Hx9…Qz</span>
        </code>
      </p>
      <p className="se-fix">
        <b>immutable</b> Keys load from your secrets manager when the server starts. Nothing to paste.
      </p>
    </div>
    <p className="pitch-lede se-redact-lede">{pillars[2].line}.</p>
    <Tag>4C · Redact: the bar sweeps in as you arrive</Tag>
  </Slide>
);

// D: proper tenancy as floors of one building that slide apart, each sealed off
const Tenancy = () => {
  const tenants = ["Northwind", "Bluefin", "Larkspur", "Orbit Labs", "Kestrel"];
  return (
    <Slide className="se-tenancy" label="Secure: tenancy">
      <div className="se-tenancy-copy">
        <p className="pitch-kicker">Proper tenancy</p>
        <h2 className="pitch-head hot">{headline}</h2>
        <p className="pitch-lede">Every account's data is its own: queries, sessions and billing stay inside one tenant.</p>
      </div>
      <div className="se-tower" aria-hidden="true">
        {tenants.map((t, i) => (
          <span key={t} className="se-floor" style={vars({ "--i": i, "--s": i % 2 ? 1 : -1 })}>
            <LockFilled />
            {t}
          </span>
        ))}
      </div>
      <Tag>4D · Tenancy: floors slide apart</Tag>
    </Slide>
  );
};

// E: modern practice: a PASETO token whose characters settle out of blur into a clear claim set
const Token = () => {
  const token = "v4.public.eyJzdWIiOiJhY2N0XzQyIiwiZXhwIjoiMjAyNy0wMS0wMSJ9.Kx7vQ2";
  return (
    <Slide className="se-token" label="Secure: tokens">
      <h2 className="pitch-head">{headline}</h2>
      <p className="se-chars" aria-hidden="true">
        {[...token].map((c, i) => (
          <span key={i} style={vars({ "--i": i % 9 })}>
            {c}
          </span>
        ))}
      </p>
      <div className="se-practices">
        {practices.map((p) => (
          <span key={p}>{p}</span>
        ))}
      </div>
      <p className="pitch-lede">{pillars[1].line}.</p>
      <Tag>4E · Token: characters settle from blur</Tag>
    </Slide>
  );
};

// F: the sign-in methods as keys on a ring, swinging with the pointer and the scroll
const Keys = () => (
  <Slide className="se-keys" label="Secure: keys">
    <div className="se-keyring" aria-hidden="true">
      <span className="se-hoop" />
      {methods.map((m, i) => (
        <span key={m} className="se-key" style={vars({ "--k": i - 1.5 })}>
          <i />
          {m}
        </span>
      ))}
    </div>
    <div className="se-keys-copy">
      <h2 className="pitch-head hot">{headline}</h2>
      <p className="pitch-lede">Every way in is already built, and every key is checked the modern way.</p>
    </div>
    <Tag>4F · Keys: swing with pointer and scroll</Tag>
  </Slide>
);

export const SecureSlides = () => (
  <>
    <Rings />
    <Vault />
    <Redact />
    <Tenancy />
    <Token />
    <Keys />
  </>
);
