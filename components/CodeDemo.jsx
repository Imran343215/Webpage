"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Reveal } from "./Reveal";
import { Icon } from "./Icons";

// Each step: type = typed char-by-char, out = printed instantly, bar = progress bar
const script = [
  { type: "cmd", text: "npx create-webscape-app@latest billing-saas" },
  { type: "out", text: "✔ Scaffolded Next.js 14 + TypeScript + Postgres", cls: "ok" },
  { type: "out", text: "✔ Auth, RBAC and Stripe billing wired up", cls: "ok" },
  { type: "cmd", text: "git push origin main" },
  { type: "bar", text: "Building & testing" },
  { type: "out", text: "✔ 248 tests passed · bundle 92 kB", cls: "ok" },
  { type: "out", text: "✔ Deployed to https://billing.acme.app", cls: "ok" },
  { type: "out", text: "⚡ Live in 38s — uptime 99.99%", cls: "hot" },
];

const metrics = [
  { k: "Deploys / week", v: "24" },
  { k: "P95 latency", v: "112ms" },
  { k: "Lighthouse", v: "100" },
];

export default function CodeDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [lines, setLines] = useState([]);
  const [typing, setTyping] = useState("");
  const [bar, setBar] = useState(null);

  useEffect(() => {
    if (!inView) return;
    let dead = false;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      while (!dead) {
        setLines([]); setTyping(""); setBar(null);
        for (const step of script) {
          if (dead) return;
          if (step.type === "cmd") {
            for (let i = 1; i <= step.text.length; i++) {
              if (dead) return;
              setTyping(step.text.slice(0, i));
              await sleep(32);
            }
            await sleep(300);
            setLines((l) => [...l, { ...step }]);
            setTyping("");
          } else if (step.type === "bar") {
            for (let p = 0; p <= 100; p += 4) {
              if (dead) return;
              setBar({ label: step.text, p });
              await sleep(45);
            }
            setBar(null);
            setLines((l) => [...l, { ...step, done: true }]);
          } else {
            await sleep(380);
            setLines((l) => [...l, { ...step }]);
          }
        }
        await sleep(4200);
      }
    })();
    return () => { dead = true; };
  }, [inView]);

  return (
    <section id="demo" className="section demo-section" ref={ref}>
      <div className="container demo-grid">
        <Reveal className="demo-copy">
          <span className="eyebrow">
            <Icon name="rocket" size={14} /> Delivery
          </span>
          <h2 className="section-title">
            From idea to <span className="gradient-text">production in days</span>
          </h2>
          <p className="section-sub" style={{ textAlign: "left", margin: 0 }}>
            Opinionated starters, automated pipelines and weekly demos mean you see working software
            early — not a slide deck.
          </p>
          <div className="demo-metrics">
            {metrics.map((m) => (
              <div key={m.k}>
                <strong>{m.v}</strong>
                <small>{m.k}</small>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="terminal-wrap" delay={0.1}>
          <div className="terminal browser">
            <div className="browser-bar">
              <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
              <span className="browser-url">~/projects — zsh</span>
            </div>
            <div className="terminal-body" aria-live="off">
              {lines.map((l, i) =>
                l.type === "cmd" ? (
                  <div key={i} className="t-line"><span className="t-prompt">❯</span> {l.text}</div>
                ) : l.type === "bar" ? (
                  <div key={i} className="t-line ok">✔ {l.text} … done</div>
                ) : (
                  <div key={i} className={`t-line ${l.cls || ""}`}>{l.text}</div>
                )
              )}
              {typing !== "" || (!bar && lines.length < script.length) ? (
                <div className="t-line"><span className="t-prompt">❯</span> {typing}<span className="t-caret" /></div>
              ) : null}
              {bar && (
                <div className="t-line">
                  <span className="t-bar"><i style={{ width: `${bar.p}%` }} /></span> {bar.p}% {bar.label}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
