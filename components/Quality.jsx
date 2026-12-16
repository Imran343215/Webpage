"use client";

import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem, EASE } from "./Reveal";
import { Icon } from "./Icons";

const gauges = [
  { label: "Performance", v: 95 },
  { label: "Accessibility", v: 95 },
  { label: "Best practices", v: 100 },
  { label: "SEO", v: 100 },
];

const checks = [
  "HTTPS everywhere with security headers",
  "Responsive on phones, tablets and desktops",
  "Core Web Vitals tuned before launch",
  "Semantic, accessible HTML",
  "Technical SEO: sitemap, metadata, schema",
  "Optimised, lazy-loaded images",
  "Analytics and error monitoring set up",
  "Backups and one-click rollbacks",
];

const R = 46;

function Gauge({ label, v, i }) {
  return (
    <div className="gauge">
      <div className="gauge-ring">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r={R} className="g-track" />
        <motion.circle
          cx="60" cy="60" r={R} className="g-fill"
          transform="rotate(-90 60 60)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: v / 100 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: EASE, delay: i * 0.12 }}
        />
      </svg>
      <motion.b initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.12 }}>{v}</motion.b>
      </div>
      <small>{label}</small>
    </div>
  );
}

export default function Quality() {
  return (
    <section id="quality" className="section quality">
      <div className="container quality-grid">
        <Reveal>
          <span className="eyebrow"><Icon name="shield" size={14} /> Quality & security</span>
          <h2 className="section-title">Built to a <span className="gradient-text">higher standard</span></h2>
          <p className="section-sub" style={{ textAlign: "left", margin: "0 0 2rem" }}>
            Every site goes through the same launch checklist. These are the scores we aim for before anything goes live.
          </p>
          <div className="gauges">
            {gauges.map((g, i) => (<Gauge key={g.label} {...g} i={i} />))}
          </div>
          <p className="quality-note">Targets for every launch, measured with Lighthouse.</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="check-card">
            <h3>Launch checklist</h3>
            <Stagger className="check-list">
              {checks.map((c) => (
                <StaggerItem key={c}><div className="check-row"><span><Icon name="check" size={13} /></span>{c}</div></StaggerItem>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
