"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./admin.css";
import FxCanvas from "@/components/FxCanvas";
import { STORAGE, useTheme } from "@/components/ThemeProvider";
import { THEMES, DEFAULT_THEME } from "@/lib/themes";
import { useAnim } from "@/components/AnimationProvider";
import { HERO_OPTIONS, EFFECTS, PRESETS, normalizeAnim } from "@/lib/animations";
import { Icon } from "@/components/Icons";

const DEVICES = { desktop: 1440, tablet: 820, mobile: 390 };

/* ------------------------------ Login ------------------------------ */
function Login({ onSuccess }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErr("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user.trim(), password: pass }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Sign-in failed.");
      onSuccess();
    } catch (error) {
      setErr(error.message || "Unable to sign in.");
      setTimeout(() => setErr(""), 3000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login" data-theme="nexus">
      <FxCanvas themeId="nexus" level="full" className="admin-login-fx" dprCap={1.5} />
      <motion.form
        onSubmit={submit}
        className={`login-card ${err ? "shake" : ""}`}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="login-logo"><Icon name="bolt" size={22} /></div>
        <h1>Admin console</h1>
        <p>Sign in to manage your site&apos;s design theme.</p>

        <label>
          <span>Username</span>
          <input value={user} onChange={(e) => setUser(e.target.value)} autoComplete="username" autoFocus placeholder="imran" />
        </label>
        <label>
          <span>Password</span>
          <div className="pw">
            <input
              type={show ? "text" : "password"}
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShow((v) => !v)}>{show ? "Hide" : "Show"}</button>
          </div>
        </label>
        {err && <div className="login-err">{err}</div>}
        <button className="btn btn-primary login-btn" type="submit" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign in"} <Icon name="arrow" size={16} />
        </button>
        <a href="/" className="login-back">← Back to website</a>
      </motion.form>
    </div>
  );
}

/* --------------------------- Theme card ---------------------------- */
function ThemeCard({ t, selected, active, saving, onSelect, onApply }) {
  return (
    <motion.article
      layout
      data-theme={t.id}
      className={`tcard ${selected ? "is-selected" : ""}`}
      onClick={onSelect}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className="tcard-fx">
        <FxCanvas themeId={t.id} level="lite" dprCap={1} />
        <span className="tcard-aa">Aa</span>
        {active && <span className="tcard-live"><i /> Live</span>}
      </div>
      <div className="tcard-body">
        <div className="tcard-head">
          <h3>{t.name}</h3>
          <span className="tcard-sw">
            {t.swatch.map((c) => (<i key={c} style={{ background: c }} />))}
          </span>
        </div>
        <p>{t.tagline}</p>
        <div className="tcard-tags"><span>{t.mood}</span><span>{t.fx}</span></div>
        <div className="tcard-actions">
          <button className="a-btn" onClick={(e) => { e.stopPropagation(); onSelect(); }}>
            {selected ? "Previewing" : "Preview"}
          </button>
          <button className="a-btn a-btn-primary" onClick={(e) => { e.stopPropagation(); onApply(); }} disabled={active || saving}>
            {saving ? "Saving..." : active ? "Applied" : "Apply to site"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/* ----------------------------- Preview ----------------------------- */
function Preview({ themeId, device, reloadKey, extra = "" }) {
  const boxRef = useRef(null);
  const [cw, setCw] = useState(700);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width));
    ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);
  const dw = DEVICES[device];
  const scale = Math.min(1, cw / dw);
  const H = 620;
  return (
    <div className="preview-box" ref={boxRef}>
      <div className="preview-frame" style={{ width: dw * scale, height: H }}>
        <iframe
          key={`${themeId}-${reloadKey}-${extra}`}
          title="Live site preview"
          src={`/?theme=${themeId}&embed=1${extra}`}
          style={{ width: dw, height: H / scale, transform: `scale(${scale})`, transformOrigin: "0 0" }}
        />
      </div>
    </div>
  );
}


/* ------------------------- Animation studio ------------------------- */
function Scramble({ text }) {
  const [t, setT] = useState(text);
  useEffect(() => {
    const g = "!<>-_/[]{}=+*^?#0123456789";
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % 26;
      setT(text.split("").map((c, k) => (k < i - 4 ? c : g[(Math.random() * g.length) | 0])).join(""));
    }, 90);
    return () => clearInterval(id);
  }, [text]);
  return <span>{t}</span>;
}

function Demo({ id }) {
  if (id === "decode") return <div className="ademo ademo-text"><Scramble text="DECODE" /></div>;
  if (id === "trail") return <div className="ademo ademo-trail"><i /><i /><i /><i /></div>;
  if (id === "blob") return <div className="ademo ademo-blob"><i /><b /></div>;
  if (id === "burst") return <div className="ademo ademo-burst">{Array.from({ length: 10 }).map((_, k) => (<i key={k} style={{ "--a": `${k * 36}deg` }} />))}</div>;
  if (id === "tilt") return <div className="ademo ademo-tilt"><b /></div>;
  if (id === "skew") return <div className="ademo ademo-skew"><i /><i /><i /></div>;
  if (id === "intro") return <div className="ademo ademo-intro"><i /><i /><b>W</b></div>;
  return null;
}

function AnimStudio({ draft, setDraft, dirty, saving, onSave, onReset }) {
  const wow = HERO_OPTIONS.filter((h) => h.wow);
  const rest = HERO_OPTIONS.filter((h) => !h.wow);
  const toggle = (id) =>
    setDraft((d) => ({ ...d, effects: d.effects.includes(id) ? d.effects.filter((x) => x !== id) : [...d.effects, id] }));
  const on = draft.effects.length + (wow.some((w) => w.id === draft.hero) ? 1 : 0);

  return (
    <section className="studio">
      <div className="admin-title" style={{ marginTop: "2.6rem" }}>
        <h1>Animation studio</h1>
        <p>10 show-stopping animations. Turn them on or off, preview the result live on the right, then save to publish for every visitor.</p>
      </div>

      <div className="presets">
        <span>Presets</span>
        {PRESETS.map((p) => (
          <button key={p.id} className="a-btn" onClick={() => setDraft({ hero: p.hero, effects: p.effects })}>{p.name}</button>
        ))}
        <button className="a-btn" onClick={() => setDraft({ hero: "default", effects: [] })}>All off</button>
      </div>

      <h3 className="studio-h">Hero backgrounds <small>pick one</small></h3>
      <div className="agrid">
        {wow.map((h, i) => (
          <article key={h.id} data-theme="nexus" className={`acard ${draft.hero === h.id ? "is-on" : ""}`} onClick={() => setDraft((d) => ({ ...d, hero: h.id }))}>
            <div className="acard-fx"><FxCanvas themeId={h.id} level="lite" dprCap={1} /><span className="acard-no">{String(i + 1).padStart(2, "0")}</span></div>
            <div className="acard-body">
              <div className="acard-head"><h4>{h.name}</h4><span className="radio">{draft.hero === h.id && <i />}</span></div>
              <p>{h.desc}</p>
              <span className="acard-cat">Hero background</span>
            </div>
          </article>
        ))}
      </div>
      <div className="hero-opts">
        {rest.map((h) => (
          <button key={h.id} className={`chip-a ${draft.hero === h.id ? "on" : ""}`} onClick={() => setDraft((d) => ({ ...d, hero: h.id }))} title={h.desc}>{h.name}</button>
        ))}
      </div>

      <h3 className="studio-h">Site-wide effects <small>turn on any combination</small></h3>
      <div className="agrid">
        {EFFECTS.map((e, i) => {
          const active = draft.effects.includes(e.id);
          return (
            <article key={e.id} data-theme="nexus" className={`acard ${active ? "is-on" : ""}`} onClick={() => toggle(e.id)}>
              <div className="acard-fx"><Demo id={e.id} /><span className="acard-no">{String(i + 4).padStart(2, "0")}</span></div>
              <div className="acard-body">
                <div className="acard-head">
                  <h4>{e.name}</h4>
                  <button className={`switch ${active ? "on" : ""}`} aria-label={`Toggle ${e.name}`} onClick={(ev) => { ev.stopPropagation(); toggle(e.id); }}><i /></button>
                </div>
                <p>{e.desc}</p>
                <span className="acard-cat">{e.cat}</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="studio-bar">
        <div><b>{on} animation{on === 1 ? "" : "s"} selected</b><span>{dirty ? "Unsaved changes — the preview shows them." : "Matches what visitors see now."}</span></div>
        <div className="studio-actions">
          <button className="a-btn" onClick={onReset} disabled={!dirty}>Undo changes</button>
          <button className="a-btn a-btn-primary" onClick={onSave} disabled={!dirty || saving}>{saving ? "Saving..." : "Save for everyone"}</button>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Dashboard ---------------------------- */
function Dashboard({ onLogout }) {
  const { theme: active, setTheme, fx, setFx, themeError } = useTheme();
  const [selected, setSelected] = useState(active || DEFAULT_THEME);
  const [device, setDevice] = useState("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const [cursor, setCursorState] = useState("on");
  const [grain, setGrainState] = useState("on");
  const [toast, setToast] = useState("");
  const [origin, setOrigin] = useState("");
  const [savingTheme, setSavingTheme] = useState(false);
  const { hero: liveHero, effects: liveEffects, setAnim } = useAnim();
  const [draft, setDraft] = useState({ hero: liveHero, effects: liveEffects });
  const [savingAnim, setSavingAnim] = useState(false);
  const liveKey = JSON.stringify({ hero: liveHero, effects: liveEffects });
  const animDirty = JSON.stringify(normalizeAnim(draft)) !== liveKey;
  const previewExtra = `&hero=${draft.hero}&anim=${draft.effects.length ? draft.effects.join(",") : "none"}`;

  const saveAnim = async () => {
    if (savingAnim) return;
    setSavingAnim(true);
    try {
      const response = await fetch("/api/site-settings/animations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(normalizeAnim(draft)),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to save animations.");
      setAnim(result);
      say("Animations saved — live for every visitor");
    } catch (error) {
      say(error.message || "Unable to save animations.");
    } finally {
      setSavingAnim(false);
    }
  };

  useEffect(() => {
    setOrigin(location.origin);
    try {
      setCursorState(localStorage.getItem(STORAGE.cursor) || "on");
      setGrainState(localStorage.getItem(STORAGE.grain) || "on");
    } catch {}
  }, []);

  useEffect(() => {
    setSelected(active || DEFAULT_THEME);
  }, [active]);

  const say = useCallback((m) => {
    setToast(m);
    setTimeout(() => setToast(""), 2200);
  }, []);

  const apply = async (id) => {
    if (savingTheme) return;
    setSavingTheme(true);
    try {
      const response = await fetch("/api/site-settings/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: id }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to save the theme.");
      setTheme(result.theme);
      setReloadKey((k) => k + 1);
      say(`“${THEMES.find((t) => t.id === result.theme).name}” is now live for everyone`);
    } catch (error) {
      say(error.message || "Unable to save the theme.");
    } finally {
      setSavingTheme(false);
    }
  };
  const setFlag = (key, val, setter) => {
    try { localStorage.setItem(STORAGE[key], val); } catch {}
    document.documentElement.dataset[key] = val;
    setter(val);
    setReloadKey((k) => k + 1);
  };
  const changeFx = (lvl) => { setFx(lvl); setReloadKey((k) => k + 1); };
  const copy = async (text, msg) => {
    try { await navigator.clipboard.writeText(text); say(msg); } catch { say("Copy failed — select and copy manually"); }
  };

  const sel = THEMES.find((t) => t.id === selected) || THEMES[0];

  return (
    <div className="admin" data-theme="nexus">
      <header className="admin-top">
        <div className="admin-brand">
          <span className="login-logo sm"><Icon name="bolt" size={16} /></span>
          <b>Webscape</b><em>Admin</em>
        </div>
        <div className="admin-top-actions">
          <a className="a-btn" href="/" target="_blank" rel="noopener noreferrer">View site ↗</a>
          <button className="a-btn" onClick={onLogout}>Log out</button>
        </div>
      </header>

      <main className="admin-main">
        <section className="admin-left">
          <div className="admin-title">
            <h1>Design themes</h1>
            <p>{THEMES.length} complete design systems — each with its own palette, typography and hero animation. Preview any of them live, then apply it for every visitor.</p>
          </div>
          <div className="tgrid">
            {THEMES.map((t) => (
              <ThemeCard
                key={t.id}
                t={t}
                selected={selected === t.id}
                active={active === t.id}
                saving={savingTheme}
                onSelect={() => setSelected(t.id)}
                onApply={() => apply(t.id)}
              />
            ))}
          </div>

          <AnimStudio
            draft={draft}
            setDraft={setDraft}
            dirty={animDirty}
            saving={savingAnim}
            onSave={saveAnim}
            onReset={() => setDraft({ hero: liveHero, effects: liveEffects })}
          />
        </section>

        <aside className="admin-right">
          <div className="panel">
            <div className="panel-head">
              <div>
                <small>Live preview</small>
                <h2>{sel.name}</h2>
              </div>
              <div className="seg" role="tablist" aria-label="Device">
                {Object.keys(DEVICES).map((d) => (
                  <button key={d} className={device === d ? "on" : ""} onClick={() => setDevice(d)}>{d}</button>
                ))}
              </div>
            </div>
            <Preview themeId={selected} device={device} reloadKey={reloadKey} extra={previewExtra} />
            <div className="panel-actions">
              <button className="a-btn a-btn-primary" onClick={() => apply(selected)} disabled={active === selected || savingTheme}>
                {savingTheme ? "Saving..." : active === selected ? "Currently applied" : `Apply “${sel.name}”`}
              </button>
              <button className="a-btn" onClick={() => copy(`${origin}/?theme=${selected}`, "Preview link copied")}>Copy preview link</button>
              <a className="a-btn" href={`/?theme=${selected}`} target="_blank" rel="noopener noreferrer">Open full screen ↗</a>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head"><div><small>Effects</small><h2>Animation settings</h2></div></div>
            <div className="row">
              <div><b>Hero animation quality</b><span>Lite uses fewer particles; Off disables the canvas.</span></div>
              <div className="seg">
                {["full", "lite", "off"].map((l) => (
                  <button key={l} className={fx === l ? "on" : ""} onClick={() => changeFx(l)}>{l}</button>
                ))}
              </div>
            </div>
            <div className="row">
              <div><b>Cursor glow</b><span>Soft spotlight that follows the mouse.</span></div>
              <button className={`switch ${cursor === "on" ? "on" : ""}`} onClick={() => setFlag("cursor", cursor === "on" ? "off" : "on", setCursorState)} aria-label="Toggle cursor glow"><i /></button>
            </div>
            <div className="row">
              <div><b>Film grain</b><span>Subtle texture over the whole page.</span></div>
              <button className={`switch ${grain === "on" ? "on" : ""}`} onClick={() => setFlag("grain", grain === "on" ? "off" : "on", setGrainState)} aria-label="Toggle film grain"><i /></button>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head"><div><small>Publishing</small><h2>Shared site theme</h2></div></div>
            <p className="hint">
              Applying a theme saves it in the shared MongoDB database for every visitor and device.
              Open site pages sync the active theme when loaded, when focused, and every 30 seconds.
            </p>
            {themeError && (
              <p className="login-err" role="alert">
                The shared theme could not be loaded. Check that MongoDB is configured and reachable.
              </p>
            )}
          </div>
        </aside>
      </main>

      <footer className="admin-foot">
        Theme updates require a server-authenticated admin session.
      </footer>

      <AnimatePresence>
        {toast && (
          <motion.div className="toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            <Icon name="check" size={16} /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(null);
  useEffect(() => {
    fetch("/api/admin/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((result) => setAuthed(result.authenticated === true))
      .catch(() => setAuthed(false));
  }, []);
  if (authed === null) return <div className="admin-boot" data-theme="nexus" />;
  return authed ? (
    <Dashboard onLogout={async () => {
      try {
        await fetch("/api/admin/session", { method: "DELETE" });
      } finally {
        setAuthed(false);
      }
    }} />
  ) : (
    <Login onSuccess={() => setAuthed(true)} />
  );
}
