"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icons";
import { CONTACT, mailHref, gmailHref, outlookHref } from "@/lib/site";

const Ctx = createContext({ openEmail: () => {} });
export const useEmail = () => useContext(Ctx);

const isMobile = () =>
  typeof navigator !== "undefined" &&
  (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && window.matchMedia("(pointer:coarse)").matches));

// Plain mailto: silently does nothing on computers without a desktop mail app,
// so on desktop we show a chooser (Gmail / Outlook / default app / copy) instead.
export default function EmailProvider({ children }) {
  const [state, setState] = useState(null); // { subject, body }
  const [copied, setCopied] = useState("");

  const openEmail = useCallback((opts = {}) => {
    if (isMobile()) {
      window.location.href = mailHref(opts.subject, opts.body);
      return;
    }
    setCopied("");
    setState({ subject: opts.subject || "", body: opts.body || "" });
  }, []);

  const close = () => setState(null);

  useEffect(() => {
    if (!state) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state]);

  const copy = async (text, what) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      ta.remove();
    }
    setCopied(what);
    setTimeout(() => setCopied(""), 1800);
  };

  return (
    <Ctx.Provider value={{ openEmail }}>
      {children}
      <AnimatePresence>
        {state && (
          <motion.div className="email-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <motion.div
              className="email-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Send us an email"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="email-x" onClick={close} aria-label="Close"><Icon name="close" size={16} /></button>
              <span className="email-ico"><Icon name="mail" size={22} /></span>
              <h3>Send us an email</h3>
              <p>Choose how you&apos;d like to send it.</p>

              <div className="email-addr">
                <b>{CONTACT.email}</b>
                <button onClick={() => copy(CONTACT.email, "addr")}>{copied === "addr" ? "Copied ✓" : "Copy address"}</button>
              </div>

              <div className="email-opts">
                <a href={gmailHref(state.subject, state.body)} target="_blank" rel="noopener noreferrer" onClick={close}>
                  <span className="eo-g">G</span> Open in Gmail
                </a>
                <a href={outlookHref(state.subject, state.body)} target="_blank" rel="noopener noreferrer" onClick={close}>
                  <span className="eo-o">O</span> Open in Outlook
                </a>
                <a href={mailHref(state.subject, state.body)} onClick={close}>
                  <Icon name="mail" size={17} /> Default mail app
                </a>
              </div>

              {state.body && (
                <button className="email-copy-msg" onClick={() => copy(`Subject: ${state.subject}\n\n${state.body}`, "msg")}>
                  {copied === "msg" ? "Message copied ✓" : "Copy the full message instead"}
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

// Drop-in replacement for <a href="mailto:…">
export function EmailLink({ subject, body, className, children, ...rest }) {
  const { openEmail } = useEmail();
  return (
    <a
      href={mailHref(subject, body)}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        openEmail({ subject, body });
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
