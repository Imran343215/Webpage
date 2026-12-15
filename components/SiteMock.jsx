"use client";

// Animated, brand-coloured mini preview of a site (built from its real content).
function Visual({ kind }) {
  if (kind === "pole") return <div className="mkv mkv-pole" />;
  if (kind === "bottle")
    return (
      <div className="mkv mkv-bottles">
        {[64, 88, 72].map((h, i) => (<span key={i} style={{ "--h": `${h}px`, animationDelay: `${i * 0.4}s` }} />))}
      </div>
    );
  if (kind === "fruit")
    return (
      <div className="mkv mkv-fruit">
        {[0, 1, 2, 3].map((i) => (<span key={i} style={{ animationDelay: `${i * 0.25}s`, "--c": i % 2 ? "var(--a)" : "var(--b)" }} />))}
      </div>
    );
  if (kind === "rings") return <div className="mkv mkv-rings"><i /><i /><i /><b /></div>;
  return <div className="mkv mkv-orbs"><i /><i /><i /></div>;
}

export default function SiteMock({ m }) {
  const { p } = m;
  return (
    <div className={`mk mk--${m.layout}`} style={{ "--bg": p.bg, "--fg": p.fg, "--a": p.a, "--b": p.b }}>
      <div className="mk-bar">{m.bar}</div>
      <div className="mk-nav">
        <b>{m.nav.brand}</b>
        {m.nav.items.map((i) => (<em key={i}>{i}</em>))}
        <i>{m.nav.cta}</i>
      </div>
      <div className="mk-hero">
        <div className="mk-hero-copy">
          <small>{m.hero.kicker}</small>
          <h5>{m.hero.title} <em>{m.hero.em}</em></h5>
          {m.hero.text && <p>{m.hero.text}</p>}
          <span className="mk-btn">{m.hero.btn}</span>
        </div>
        <Visual kind={m.visual} />
      </div>
      <div className="mk-tiles">{m.tiles.map((t) => (<span key={t}>{t}</span>))}</div>
      <div className="mk-strip">{m.strip.map((t) => (<span key={t}>{t}</span>))}</div>
    </div>
  );
}
