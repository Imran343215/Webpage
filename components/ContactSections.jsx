"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, EASE } from "./Reveal";
import { Icon } from "./Icons";
import Magnetic from "./Magnetic";
import FxCanvas from "./FxCanvas";
import { useTheme } from "./ThemeProvider";
import { useAnim } from "./AnimationProvider";
import { CONTACT, telHref, waHref, directionsHref, mapsHref } from "@/lib/site";

export function ContactHero() {
  const { theme, fx } = useTheme();
  const { hero } = useAnim();
  const heroFx = hero === "default" ? theme : hero;
  const words = ["Let's", "talk", "about", "your", "project"];
  return (
    <section className="contact-hero">
      <div className="aurora" />
      <FxCanvas key={heroFx + theme + fx} themeId={heroFx} level={fx} className="hero-fx" />
      <div className="container contact-hero-inner">
        <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>Contact</b></nav>
        <h1 className="hero-title" aria-label={words.join(" ")}>
          {words.map((w, i) => (
            <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}>
              <motion.span
                style={{ display: "inline-block" }}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.09 }}
                className={i === words.length - 1 ? "gradient-text" : ""}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="contact-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.7 }}>
          Tell us what you need and we&apos;ll reply within 24 hours with ideas and a tailored quote.
        </motion.p>
        <motion.div className="contact-hero-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.7 }}>
          <Magnetic><a href="#enquiry" className="btn btn-primary">Start your enquiry <Icon name="arrow" size={16} /></a></Magnetic>
          <Magnetic><a href={telHref()} className="btn btn-ghost"><Icon name="phone" size={16} /> Call {CONTACT.phone}</a></Magnetic>
          <Magnetic><a href={waHref("Hi! I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Icon name="whatsapp" size={16} /> WhatsApp</a></Magnetic>
        </motion.div>
      </div>
    </section>
  );
}

export function VisitOffice() {
  return (
    <section className="section visit">
      <div className="container visit-grid">
        <Reveal>
          <a className="map-card" href={mapsHref()} target="_blank" rel="noopener noreferrer" aria-label="Open our location in Google Maps">
            <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
              <defs>
                <pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M40 0H0V40" fill="none" stroke="currentColor" strokeOpacity="0.1" />
                </pattern>
              </defs>
              <rect width="600" height="400" fill="url(#mapgrid)" />
              <path className="road road-a" d="M-10 300 C 120 270, 200 200, 300 205 S 480 120, 620 90" />
              <path className="road road-b" d="M140 -10 C 190 120, 260 330, 300 420" />
              <path className="road road-c" d="M-10 110 C 160 150, 380 230, 620 260" />
              <g className="pin" transform="translate(300 195)">
                <circle className="ripple" cy="40" r="10" />
                <circle className="ripple r2" cy="40" r="10" />
                <path d="M0 -38 C -20 -38 -34 -24 -34 -8 C -34 14 0 40 0 40 C 0 40 34 14 34 -8 C 34 -24 20 -38 0 -38 Z" />
                <circle cy="-10" r="10" className="pin-dot" />
              </g>
            </svg>
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-title">Visit our <span className="gradient-text">office</span></h2>
          <address className="addr">{CONTACT.addressLines.map((l) => (<span key={l}>{l}</span>))}</address>
          <p className="hours"><Icon name="clock" size={15} /> {CONTACT.hours}</p>
          <div className="visit-actions">
            <a className="btn btn-primary" href={directionsHref()} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={16} /> Get directions</a>
            <a className="btn btn-ghost" href={waHref("Hi! I'd like to visit your office.")} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} /> WhatsApp us</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const faqs = [
  ["How quickly will you reply?", "Within 24 hours on working days — usually much faster on WhatsApp. A real person reads every enquiry."],
  ["How much will my project cost?", "Every project is scoped individually. Share your goals and budget range in the form and we'll send a tailored proposal with a clear price and timeline — no surprise fees."],
  ["Do you only work with local businesses?", "No. We work remotely with clients across India and worldwide, and can meet by video call or in person where it makes sense."],
  ["Can I combine several services?", "Yes — most clients do. Select as many services as you like in the form; design, development, AI and support all come from one team."],
];

export function ContactFAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section cfaq">
      <div className="container cfaq-grid">
        <Reveal><h2 className="section-title">Before you <br />get in touch</h2></Reveal>
        <Reveal delay={0.1}>
          <div className="faq-list">
            {faqs.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <div key={q} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button type="button" className="faq-trigger" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{q}</span><span className="faq-plus" aria-hidden>{isOpen ? "−" : "+"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="faq-answer-wrap">
                        <p className="faq-answer">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function BigMarquee() {
  const row = ["Get a free quote", "Let's build something great", "Say hello"];
  return (
    <section className="big-marquee" aria-hidden="true">
      <div className="big-track">
        {[0, 1].map((k) => (
          <div key={k} className="big-row">
            {row.map((t) => (<span key={t}>{t}<i>✦</i></span>))}
          </div>
        ))}
      </div>
    </section>
  );
}
