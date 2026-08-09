"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { Icon } from "./Icons";

export default function CTA() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <section id="contact" className="section" style={{ paddingBottom: "5rem" }}>
      <div className="container">
        <Reveal>
          <div className="cta-panel">
            <div className="cta-glow" />
            <div className="cta-content">
              <span className="eyebrow">
                <Icon name="rocket" size={14} /> Let's build together
              </span>
              <h2 className="section-title">
                Ready for a website you're{" "}
                <span className="gradient-text-hot">proud to share?</span>
              </h2>
              <p className="section-sub center">
                Tell us about your business and goals. We'll reply within one
                business day with honest next steps — free site review included.
              </p>

              {sent ? (
                <div className="cta-success">
                  <span className="success-check">
                    <Icon name="check" size={22} />
                  </span>
                  <div>
                    <strong>You're on the list!</strong>
                    <p>We'll get back to you within 24 hours.</p>
                  </div>
                </div>
              ) : (
                <form className="cta-form" onSubmit={submit}>
                  <input
                    type="email"
                    required
                    placeholder="you@yourcompany.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Email address"
                  />
                  <button type="submit" className="btn btn-primary">
                    Start a project <Icon name="arrow" size={16} />
                  </button>
                </form>
              )}

              <p className="cta-note">
                <Icon name="shield" size={14} /> No spam. No pressure. Just a
                clear plan for your next website.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}