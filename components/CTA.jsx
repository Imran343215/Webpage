"use client";

import { Reveal } from "./Reveal";
import { Icon } from "./Icons";
import Link from "next/link";
import { CONTACT, telHref, waHref } from "@/lib/site";
import { EmailLink } from "./EmailProvider";

export default function CTA() {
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

              <div className="cta-actions">
                <Link href="/contact#enquiry" className="btn btn-primary">
                  Start your enquiry <Icon name="arrow" size={16} />
                </Link>
                <a href={waHref("Hi! I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                  <Icon name="whatsapp" size={16} /> WhatsApp
                </a>
                <a href={telHref()} className="btn btn-ghost">
                  <Icon name="phone" size={16} /> {CONTACT.phone}
                </a>
                <EmailLink subject="Website enquiry" className="btn btn-ghost">
                  <Icon name="mail" size={16} /> Email us
                </EmailLink>
              </div>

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