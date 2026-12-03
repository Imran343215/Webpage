"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./admin.css";
import FxCanvas from "@/components/FxCanvas";
import { STORAGE, useTheme } from "@/components/ThemeProvider";
import { THEMES, DEFAULT_THEME } from "@/lib/themes";
import { Icon } from "@/components/Icons";

// NOTE: this is a client-side, static login for convenience only.
// Anyone who inspects the JS bundle can read these values — don't rely on it to protect real data.
const ADMIN_USER = "imran";
const ADMIN_PASS = "imran123";
const SESSION_KEY = "ws-admin";

const DEVICES = { desktop: 1440, tablet: 820, mobile: 390 };

/* ------------------------------ Login ------------------------------ */
function Login({ onSuccess }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState(false);
  const [show, setShow] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (user.trim() === ADMIN_USER && pass === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, "1");
      onSuccess();
    } else {
      setErr(true);
      setTimeout(() => setErr(false), 600);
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
        {err && <div className="login-err">Incorrect username or password.</div>}
        <button className="btn btn-primary login-btn" type="submit">
          Sign in <Icon name="arrow" size={16} />
        </button>
        <a href="/" className="login-back">← Back to website</a>
      </motion.form>
    </div>
  );
}

/* --------------------------- Theme card ---------------------------- */
function ThemeCard({ t, selected, active, onSelect, onApply }) {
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
          <button className="a-btn a-btn-primary" onClick={(e) => { e.stopPropagation(); onApply(); }} disabled={active}>
            {active ? "Applied" : "Apply to site"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/* ----------------------------- Preview ----------------------------- */
function Preview({ themeId, device, reloadKey }) {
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
          key={`${themeId}-${reloadKey}`}
          title="Live site preview"
          src={`/?theme=${themeId}&embed=1`}
          style={{ width: dw, height: H / scale, transform: `scale(${scale})`, transformOrigin: "0 0" }}
        />
      </div>
    </div>
  );
}

/* ---------------------------- Dashboard ---------------------------- */
function Dashboard({ onLogout }) {
  const { theme: active, setTheme, fx, setFx } = useTheme();
  const [selected, setSelected] = useState(active || DEFAULT_THEME);
  const [device, setDevice] = useState("desktop");
  const [reloadKey, setReloadKey] = useState(0);
  const [cursor, setCursorState] = useState("on");
  const [grain, setGrainState] = useState("on");
  const [toast, setToast] = useState("");
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setSelected(document.documentElement.dataset.theme || DEFAULT_THEME);
    setOrigin(location.origin);
    try {
      setCursorState(localStorage.getItem(STORAGE.cursor) || "on");
      setGrainState(localStorage.getItem(STORAGE.grain) || "on");
    } catch {}
  }, []);

  const say = useCallback((m) => {
    setToast(m);
    setTimeout(() => setToast(""), 2200);
  }, []);

  const apply = (id) => {
    setTheme(id);
    setReloadKey((k) => k + 1);
    say(`“${THEMES.find((t) => t.id === id).name}” is now live on your site`);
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
          <button className="a-btn" onClick={() => { sessionStorage.removeItem(SESSION_KEY); onLogout(); }}>Log out</button>
        </div>
      </header>

      <main className="admin-main">
        <section className="admin-left">
          <div className="admin-title">
            <h1>Design themes</h1>
            <p>Six complete designs — palette, typography, card style and a unique interactive hero animation. Preview any of them live on the right, then apply.</p>
          </div>
          <div className="tgrid">
            {THEMES.map((t) => (
              <ThemeCard
                key={t.id}
                t={t}
                selected={selected === t.id}
                active={active === t.id}
                onSelect={() => setSelected(t.id)}
                onApply={() => apply(t.id)}
              />
            ))}
          </div>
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
            <Preview themeId={selected} device={device} reloadKey={reloadKey} />
            <div className="panel-actions">
              <button className="a-btn a-btn-primary" onClick={() => apply(selected)} disabled={active === selected}>
                {active === selected ? "Currently applied" : `Apply “${sel.name}”`}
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
            <div className="panel-head"><div><small>Publishing</small><h2>Make it the default for everyone</h2></div></div>
            <p className="hint">
              &ldquo;Apply&rdquo; saves your choice in <b>this browser</b>. To make a theme the default for
              <b> all visitors</b>, set this environment variable (in <code>.env.local</code> or on Vercel) and redeploy:
            </p>
            <div className="code">
              <code>NEXT_PUBLIC_DEFAULT_THEME={selected}</code>
              <button className="a-btn" onClick={() => copy(`NEXT_PUBLIC_DEFAULT_THEME=${selected}`, "Copied")}>Copy</button>
            </div>
          </div>
        </aside>
      </main>

      <footer className="admin-foot">
        Demo login is client-side only — add real server auth before storing anything sensitive here.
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
    setAuthed(sessionStorage.getItem(SESSION_KEY) === "1");
  }, []);
  if (authed === null) return <div className="admin-boot" data-theme="nexus" />;
  return authed ? <Dashboard onLogout={() => setAuthed(false)} /> : <Login onSuccess={() => setAuthed(true)} />;
}
