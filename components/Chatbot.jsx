"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "./Icons";
import { CONTACT, telHref, waHref } from "@/lib/site";
import { useEmail } from "./EmailProvider";

const CHIPS = ["Our services", "Pricing", "Timeline", "Talk to a human"];

const act = {
  wa: () => ({ label: "Continue on WhatsApp", href: waHref("Hi! I'd like to know more about your services."), kind: "wa", icon: "whatsapp" }),
  call: () => ({ label: `Call ${CONTACT.phone}`, href: telHref(), kind: "ghost", icon: "phone" }),
  mail: () => ({ label: "Email us", email: true, kind: "ghost", icon: "mail" }),
  form: () => ({ label: "Start your enquiry", href: "/contact#enquiry", kind: "ghost", icon: "arrow" }),
};

function answer(raw) {
  const t = raw.toLowerCase();
  const has = (...w) => w.some((x) => t.includes(x));
  if (has("hi", "hello", "hey") && t.length < 14)
    return { text: `Hi! 👋 Ask me about services, pricing or timelines — or talk to the team directly.`, actions: [act.wa()] };
  if (has("price", "cost", "quote", "budget", "charge", "how much"))
    return {
      text: "Every project is scoped and quoted individually. Most work fits three shapes — Launch (MVPs & sites), Scale (SaaS & platforms) and Enterprise (long-term products). Tell us what you need and we'll reply within 24 hours with a tailored quote.",
      actions: [act.form(), act.wa()],
    };
  if (has("time", "long", "deliver", "week", "days", "deadline", "fast", "when"))
    return {
      text: "Launch projects usually take 2–4 weeks, Scale builds 6–12 weeks, and Enterprise work follows a roadmap. You'll get a clear timeline before we start.",
      actions: [act.form(), act.wa()],
    };
  if (has("ai", "automation", "chatbot", "gpt", "llm"))
    return { text: "Yes — we build AI assistants, smart recommenders and workflow automation, and wire them into your product with proper guardrails.", actions: [act.form()] };
  if (has("mobile", "android", "ios", "app"))
    return { text: "We build web apps, PWAs and cross-platform mobile apps, with push notifications, payments and real-time features.", actions: [act.form()] };
  if (has("support", "maintain", "maintenance", "fix", "bug"))
    return { text: "We offer ongoing support & maintenance: monitoring, updates, security patches and new features after launch.", actions: [act.form()] };
  if (has("service", "build", "offer", "what do you", "do you do", "develop", "website", "software", "saas", "ecommerce", "e-commerce"))
    return {
      text: "We design and build custom software, websites & web apps, SaaS platforms, e-commerce, mobile apps, AI & automation, UI/UX and cloud/DevOps — all under one team.",
      actions: [act.form(), act.wa()],
    };
  if (has("human", "person", "call", "phone", "email", "whatsapp", "contact", "talk", "speak", "reach"))
    return { text: `Happy to connect you with the team (${CONTACT.hours}). Pick whichever is easiest:`, actions: [act.wa(), act.call(), act.mail()] };
  return {
    text: "I'm not 100% sure about that one — the team can answer it properly. The quickest way is WhatsApp, or use the enquiry form.",
    actions: [act.wa(), act.form()],
  };
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([
    { from: "bot", text: `Hi 👋 I'm the ${CONTACT.brand} assistant. Ask me about services, pricing or timelines — or continue straight on WhatsApp for the fastest reply.`, actions: [act.wa()] },
  ]);
  const endRef = useRef(null);
  const { openEmail } = useEmail();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, typing, open]);

  const send = (text) => {
    const clean = text.trim();
    if (!clean || typing) return;
    setMsgs((m) => [...m, { from: "me", text: clean }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", ...answer(clean) }]);
      setTyping(false);
    }, 650);
  };

  return (
    <div className="chatbot" data-open={open}>
      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-panel"
            role="dialog"
            aria-label="Chat with us"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <div className="chat-head">
              <span className="chat-avatar">{CONTACT.brand.slice(0, 1)}</span>
              <div>
                <b>{CONTACT.brand}</b>
                <small><i /> Online now</small>
              </div>
              <button className="chat-x" onClick={() => setOpen(false)} aria-label="Close chat">
                <Icon name="close" size={16} />
              </button>
            </div>

            <div className="chat-body">
              {msgs.map((m, i) => (
                <div key={i} className={`bubble-row ${m.from}`}>
                  <div className="bubble">
                    <p>{m.text}</p>
                    {m.actions && (
                      <div className="bubble-actions">
                        {m.actions.map((a) => a.email ? (
                          <button key={a.label} type="button" className={`chat-act ${a.kind}`} onClick={() => openEmail({ subject: "Website enquiry" })}>
                            <Icon name={a.icon} size={15} /> {a.label}
                          </button>
                        ) : (
                          <a
                            key={a.label}
                            href={a.href}
                            className={`chat-act ${a.kind}`}
                            {...(a.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          >
                            <Icon name={a.icon} size={15} /> {a.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="bubble-row bot">
                  <div className="bubble typing"><i /><i /><i /></div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="chat-chips">
              {CHIPS.map((c) => (
                <button key={c} onClick={() => send(c)}>{c}</button>
              ))}
            </div>

            <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about pricing, services…" aria-label="Message" />
              <button type="submit" aria-label="Send" disabled={!input.trim()}><Icon name="send" size={16} /></button>
            </form>
            <div className="chat-foot">{CONTACT.hours} · {CONTACT.phone}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="chat-launcher"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        <span className="chat-ping" />
        <Icon name={open ? "close" : "chat"} size={18} />
        <span>{open ? "Close" : "Chat with us"}</span>
      </motion.button>
    </div>
  );
}
