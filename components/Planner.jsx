"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Reveal, EASE } from "./Reveal";
import { Icon } from "./Icons";
import { useEmail } from "./EmailProvider";
import { CONTACT, waHref } from "@/lib/site";
import Link from "next/link";

const TYPES = [
  { id: "Website", icon: "globe", wk: [2, 4] },
  { id: "E-commerce", icon: "cart", wk: [4, 8] },
  { id: "Web app / SaaS", icon: "layers", wk: [8, 14] },
  { id: "Mobile app", icon: "phone", wk: [8, 14] },
  { id: "AI / automation", icon: "bolt", wk: [4, 10] },
];
const SIZES = [
  { id: "Small", m: 0.8 },
  { id: "Medium", m: 1 },
  { id: "Large", m: 1.5 },
];
const EXTRAS = ["Admin panel", "Payments", "User accounts", "AI features", "Multi-language", "3rd-party integrations"];

export default function Planner() {
  const { openEmail } = useEmail();
  const [type, setType] = useState(TYPES[0]);
  const [size, setSize] = useState(SIZES[1]);
  const [extras, setExtras] = useState([]);
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");

  const toggle = (x) => setExtras((e) => (e.includes(x) ? e.filter((y) => y !== x) : [...e, x]));

  const est = useMemo(() => {
    const lo = Math.max(1, Math.round(type.wk[0] * size.m + extras.length * 0.7));
    const hi = Math.max(lo + 1, Math.round(type.wk[1] * size.m + extras.length * 1.4));
    const score = Math.min(100, Math.round(((lo + hi) / 2 / 24) * 100));
    return { lo, hi, score };
  }, [type, size, extras]);

  const plan = () =>
    `Hi ${CONTACT.brand}! Here's the project I have in mind:\n\nType: ${type.id}\nSize: ${size.id}\nExtras: ${extras.length ? extras.join(", ") : "none"}\nIndicative timeline: ${est.lo}–${est.hi} weeks\n\nCan we talk?`;

  const audit = () => `Hi ${CONTACT.brand}! Please run a free audit of my website: ${url}\nMy email: ${email}`;
  const validAudit = () => {
    if (!/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/.test(url.trim())) return setErr("Enter your website address, e.g. example.com"), false;
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email"), false;
    setErr("");
    return true;
  };

  return (
    <section id="planner" className="section planner">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow"><Icon name="rocket" size={14} /> Plan your project</span>
          <h2 className="section-title">Get a feel for it <span className="gradient-text">in 60 seconds</span></h2>
          <p className="section-sub">Pick what you need for an indicative timeline — or ask for a free audit of your current site.</p>
        </Reveal>

        <div className="planner-grid">
          <Reveal className="plan-card">
            <div className="pl-step"><b>1 · What are you building?</b>
              <div className="chips">{TYPES.map((t) => (
                <button key={t.id} type="button" className={`chip ${type.id === t.id ? "on" : ""}`} onClick={() => setType(t)}><Icon name={t.icon} size={14} /> {t.id}</button>
              ))}</div>
            </div>
            <div className="pl-step"><b>2 · How big?</b>
              <div className="chips">{SIZES.map((s) => (
                <button key={s.id} type="button" className={`chip ${size.id === s.id ? "on" : ""}`} onClick={() => setSize(s)}>{s.id}</button>
              ))}</div>
            </div>
            <div className="pl-step"><b>3 · Anything extra?</b>
              <div className="chips">{EXTRAS.map((x) => (
                <button key={x} type="button" className={`chip ${extras.includes(x) ? "on" : ""}`} onClick={() => toggle(x)}>{x}</button>
              ))}</div>
            </div>

            <div className="pl-result">
              <div>
                <small>Indicative timeline</small>
                <motion.strong key={`${est.lo}-${est.hi}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
                  {est.lo}–{est.hi} <em>weeks</em>
                </motion.strong>
              </div>
              <div className="pl-meter" aria-hidden="true"><small>Complexity</small><span><motion.i animate={{ width: `${est.score}%` }} transition={{ duration: 0.6, ease: EASE }} /></span></div>
            </div>
            <p className="pl-note">Indicative only — we confirm scope and timeline after a short call.</p>
            <div className="pl-actions">
              <a className="btn btn-wa" href={waHref(plan())} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} /> Send plan on WhatsApp</a>
              <button className="btn btn-ghost" onClick={() => openEmail({ subject: `Project plan — ${type.id}`, body: plan() })}><Icon name="mail" size={16} /> Email it</button>
              <Link href="/contact#enquiry" className="btn btn-ghost">Full enquiry form <Icon name="arrow" size={15} /></Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="audit-card">
            <span className="audit-ico"><Icon name="search" size={22} /></span>
            <h3>Free website audit</h3>
            <p>Already have a site? We&apos;ll review speed, SEO, mobile experience and conversion — and send back clear, prioritised fixes.</p>
            <label className="fld"><span>Your website</span><input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="example.com" inputMode="url" /></label>
            <label className="fld"><span>Your email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></label>
            {err && <i className="audit-err">{err}</i>}
            <div className="pl-actions">
              <button className="btn btn-primary" onClick={() => validAudit() && window.open(waHref(audit()), "_blank", "noopener,noreferrer")}><Icon name="whatsapp" size={16} /> Request on WhatsApp</button>
              <button className="btn btn-ghost" onClick={() => validAudit() && openEmail({ subject: "Free website audit request", body: audit() })}><Icon name="mail" size={16} /> By email</button>
            </div>
            <ul className="audit-list">
              <li><Icon name="check" size={14} /> No obligation</li><li><Icon name="check" size={14} /> Reply within 24 hours</li><li><Icon name="check" size={14} /> Actionable, plain-English report</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
