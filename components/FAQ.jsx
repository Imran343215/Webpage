"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, EASE } from "./Reveal";
import { Icon } from "./Icons";

const faqs = [
  {
    q: "What kinds of websites do you build?",
    a: "Almost any business website — corporate and marketing sites, e-commerce stores, B2B and SaaS product sites, landing pages, and custom web apps or client portals. If it lives on the web, we can design and build it.",
  },
  {
    q: "How long does a typical project take?",
    a: "Most marketing sites ship in 4–8 weeks. Larger builds — e-commerce, multi-language, or custom platforms — usually run 8–14 weeks. You’ll get a clear timeline before we start.",
  },
  {
    q: "Do you handle design and development?",
    a: "Yes. Strategy, UI/UX, motion, and front-end/back-end development stay with one team. That means fewer hand-offs and a tighter final product.",
  },
  {
    q: "Can you rebuild or redesign an existing site?",
    a: "Absolutely. Many clients come to us with an outdated site. We audit what’s working, redesign the experience, and migrate content carefully so you don’t lose SEO equity.",
  },
  {
    q: "How do pricing and kickoff work?",
    a: "We start with a short discovery call, then share a scoped proposal with deliverables, timeline, and investment. No surprise fees — you approve the plan before work begins.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section">
      <div className="container faq-layout">
        <Reveal>
          <span className="eyebrow">
            <Icon name="search" size={14} /> FAQ
          </span>
          <h2 className="section-title">
            Questions,{" "}
            <span className="gradient-text">answered</span>
          </h2>
          <p className="section-sub about-lead">
            Straight answers about how we work, what we build, and what to
            expect when you start a project with us.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="faq-list">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-plus" aria-hidden>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="faq-answer-wrap"
                      >
                        <p className="faq-answer">{item.a}</p>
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
