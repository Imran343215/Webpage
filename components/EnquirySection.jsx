"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, EASE } from "./Reveal";
import { Icon } from "./Icons";
import { CONTACT, telHref, mailHref, waHref, mapsHref } from "@/lib/site";
import { EmailLink, useEmail } from "./EmailProvider";

const SERVICES = [
  { id: "Custom Software", icon: "code" },
  { id: "Web Design & Development", icon: "globe" },
  { id: "Mobile App Development", icon: "phone" },
  { id: "AI & Automation", icon: "bolt" },
  { id: "E-commerce", icon: "cart" },
  { id: "SaaS Platform", icon: "layers" },
  { id: "UI/UX Design", icon: "paint" },
  { id: "Cloud & DevOps", icon: "rocket" },
  { id: "SEO & Performance", icon: "search" },
  { id: "Support & Maintenance", icon: "shield" },
];
const BUDGETS = ["Under ₹50k", "₹50k – ₹2L", "₹2L – ₹10L", "₹10L+", "Not sure yet"];
const TIMELINES = ["ASAP", "1–3 months", "3+ months", "Flexible"];
const STEPS = ["Services", "Your project", "Your details"];

const cards = [
  { icon: "phone", label: "Call us", value: CONTACT.phone, href: telHref() },
  { icon: "mail", label: "Email us", value: CONTACT.email, mail: true },
  { icon: "whatsapp", label: "WhatsApp", value: "Chat with us now", href: waHref("Hi! I'd like to discuss a project."), ext: true },
  { icon: "pin", label: "Visit us", value: CONTACT.addressLines[1] || CONTACT.addressLines[0], href: mapsHref(), ext: true },
];

const next = [
  ["We reply within 24 hours", "A real person reads every enquiry and gets back to you."],
  ["You get a tailored proposal", "A custom scope, timeline and quote built around your goals."],
  ["Your project lead gets started", "One dedicated contact who keeps everything moving."],
];

export default function EnquirySection() {
  const [step, setStep] = useState(0);
  const [services, setServices] = useState([]);
  const [desc, setDesc] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [d, setD] = useState({ name: "", email: "", phone: "", company: "" });
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(null); // "wa" | "mail"
  const { openEmail } = useEmail();

  const toggle = (id) => setServices((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const message = () =>
    [
      `Hi ${CONTACT.brand}! I'd like to start a project.`,
      "",
      `Name: ${d.name}${d.company ? ` (${d.company})` : ""}`,
      `Email: ${d.email}`,
      d.phone ? `Phone: ${d.phone}` : null,
      `Services: ${services.join(", ")}`,
      budget ? `Budget: ${budget}` : null,
      timeline ? `Timeline: ${timeline}` : null,
      desc ? `\nAbout the project:\n${desc}` : null,
    ]
      .filter((x) => x !== null)
      .join("\n");

  const validateDetails = () => {
    const e = {};
    if (d.name.trim().length < 2) e.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Enter a valid email";
    if (d.phone && d.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number";
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const sendWhatsApp = () => {
    if (!validateDetails()) return;
    window.open(waHref(message()), "_blank", "noopener,noreferrer");
    setSent("wa");
  };
  const sendEmail = () => {
    if (!validateDetails()) return;
    openEmail({ subject: `Project enquiry — ${d.name}`, body: message() });
    setSent("mail");
  };

  const reset = () => {
    setStep(0); setServices([]); setDesc(""); setBudget(""); setTimeline("");
    setD({ name: "", email: "", phone: "", company: "" }); setErr({}); setSent(null);
  };

  const slide = { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -30 }, transition: { duration: 0.35, ease: EASE } };

  return (
    <section id="enquiry" className="section enquiry">
      <div className="container enquiry-grid">
        <div className="enquiry-info">
          <Reveal>
            <h2 className="section-title">Send us <br /><span className="gradient-text">an enquiry</span></h2>
            <p className="enquiry-lead">Pick your services, tell us about the project, and we&apos;ll take it from there.</p>
          </Reveal>

          <div className="info-cards">
            {cards.map((c, i) => (
              <Reveal key={c.label} delay={0.05 * i} y={20}>
                {(() => {
                  const Tag = c.mail ? EmailLink : "a";
                  const props = c.mail
                    ? { subject: "Website enquiry" }
                    : { href: c.href, ...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {}) };
                  return (
                    <Tag className="info-card" {...props}>
                      <span className="info-ico"><Icon name={c.icon} size={20} /></span>
                      <span className="info-txt"><small>{c.label}</small><b>{c.value}</b></span>
                      <Icon name="arrow" size={16} className="info-arrow" />
                    </Tag>
                  );
                })()}
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="next-card">
              <h4>What happens next</h4>
              <ol>
                {next.map(([t, p], i) => (
                  <li key={t}><span>{i + 1}</span><div><b>{t}</b><p>{p}</p></div></li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="enquiry-form-wrap">
          <div className="form-card">
            {sent ? (
              <motion.div className="form-done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <span className="success-check"><Icon name="check" size={26} /></span>
                <h3>{sent === "wa" ? "WhatsApp is opening…" : "Pick your email app"}</h3>
                <p>{sent === "wa" ? <>Just press <b>Send</b> in WhatsApp and your enquiry is with us.</> : <>Choose Gmail, Outlook or your mail app, then press <b>Send</b>.</>} We reply within 24 hours.</p>
                <div className="done-links">
                  <a className="btn btn-ghost" href={waHref(message())} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} /> Open WhatsApp again</a>
                  <button className="btn btn-ghost" onClick={() => openEmail({ subject: `Project enquiry — ${d.name}`, body: message() })}><Icon name="mail" size={16} /> Open email again</button>
                </div>
                <button className="link-btn" onClick={reset}>Start another enquiry</button>
              </motion.div>
            ) : (
              <>
                <h3 className="form-title">Start your project</h3>
                <p className="form-sub">Three quick steps. Takes about a minute.</p>

                <div className="stepper" role="list">
                  <div className="stepper-line"><motion.i animate={{ width: `${(step / 2) * 100}%` }} transition={{ duration: 0.4, ease: EASE }} /></div>
                  {STEPS.map((s, i) => (
                    <div key={s} role="listitem" className={`stp ${i === step ? "on" : ""} ${i < step ? "done" : ""}`}>
                      <span>{i < step ? <Icon name="check" size={11} /> : i + 1}</span>{s}
                    </div>
                  ))}
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {step === 0 && (
                    <motion.div key="s0" {...slide}>
                      <div className="sel-head"><b>Services you&apos;re interested in</b><small>{services.length} selected</small></div>
                      <div className="svc-grid">
                        {SERVICES.map((s) => {
                          const on = services.includes(s.id);
                          return (
                            <button key={s.id} type="button" className={`svc ${on ? "on" : ""}`} aria-pressed={on} onClick={() => toggle(s.id)}>
                              <span className="svc-ico"><Icon name={s.icon} size={16} /></span>
                              <span className="svc-name">{s.id}</span>
                              <span className="svc-tick">{on && <Icon name="check" size={12} />}</span>
                            </button>
                          );
                        })}
                      </div>
                      <button className="btn btn-primary form-cta" disabled={!services.length} onClick={() => setStep(1)}>
                        {services.length ? `Continue with ${services.length}` : "Select a service"} <Icon name="arrow" size={16} />
                      </button>
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div key="s1" {...slide}>
                      <label className="fld">
                        <span>Tell us about your project <em>(optional)</em></span>
                        <textarea rows={4} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="What are you building, who is it for, and what does success look like?" />
                      </label>
                      <div className="fld"><span>Budget</span>
                        <div className="chips">{BUDGETS.map((b) => (
                          <button type="button" key={b} className={`chip ${budget === b ? "on" : ""}`} onClick={() => setBudget(budget === b ? "" : b)}>{b}</button>
                        ))}</div>
                      </div>
                      <div className="fld"><span>Timeline</span>
                        <div className="chips">{TIMELINES.map((t) => (
                          <button type="button" key={t} className={`chip ${timeline === t ? "on" : ""}`} onClick={() => setTimeline(timeline === t ? "" : t)}>{t}</button>
                        ))}</div>
                      </div>
                      <div className="form-nav">
                        <button className="btn btn-ghost" onClick={() => setStep(0)}>Back</button>
                        <button className="btn btn-primary" onClick={() => setStep(2)}>Continue <Icon name="arrow" size={16} /></button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="s2" {...slide}>
                      <div className="fld-row">
                        <label className={`fld ${err.name ? "bad" : ""}`}><span>Your name *</span>
                          <input value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} autoComplete="name" placeholder="Jane Doe" />
                          {err.name && <i>{err.name}</i>}
                        </label>
                        <label className="fld"><span>Company</span>
                          <input value={d.company} onChange={(e) => setD({ ...d, company: e.target.value })} autoComplete="organization" placeholder="Acme Ltd" />
                        </label>
                      </div>
                      <div className="fld-row">
                        <label className={`fld ${err.email ? "bad" : ""}`}><span>Email *</span>
                          <input type="email" value={d.email} onChange={(e) => setD({ ...d, email: e.target.value })} autoComplete="email" placeholder="you@company.com" />
                          {err.email && <i>{err.email}</i>}
                        </label>
                        <label className={`fld ${err.phone ? "bad" : ""}`}><span>Phone</span>
                          <input type="tel" value={d.phone} onChange={(e) => setD({ ...d, phone: e.target.value })} autoComplete="tel" placeholder="+91 …" />
                          {err.phone && <i>{err.phone}</i>}
                        </label>
                      </div>
                      <p className="send-note">Choose how to send it — your message is pre-filled and opens in the app you pick.</p>
                      <div className="send-row">
                        <button className="btn btn-wa" onClick={sendWhatsApp}><Icon name="whatsapp" size={17} /> Send via WhatsApp</button>
                        <button className="btn btn-primary" onClick={sendEmail}><Icon name="mail" size={17} /> Send via email</button>
                      </div>
                      <button className="link-btn" onClick={() => setStep(1)}>← Back</button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <p className="form-foot"><Icon name="check" size={12} /> We reply within 24 hours · <a href="#">Privacy policy</a></p>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
