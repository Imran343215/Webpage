"use client";

import { Reveal } from "./Reveal";
import { Icon } from "./Icons";

const facts = [
  { label: "Founded", value: "2018" },
  { label: "Projects", value: "240+" },
  { label: "Team", value: "Design + Eng" },
  { label: "Focus", value: "Web & Product" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <span className="eyebrow">
            <Icon name="globe" size={14} /> About the studio
          </span>
          <h2 className="section-title">
            A small team obsessed with{" "}
            <span className="gradient-text">great websites</span>
          </h2>
          <p className="section-sub about-lead">
            Webscape is a design and development studio. We partner with
            startups and established companies to create websites that look
            exceptional, move with purpose, and help the business grow —
            whether that means more leads, more sales, or a stronger brand.
          </p>
          <p className="about-body">
            We work across industries: professional services, e-commerce,
            technology, finance, real estate, and beyond. If you need a website
            that feels modern and works hard, we build it.
          </p>
          <a href="#contact" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
            Talk with our team <Icon name="arrow" size={16} />
          </a>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="about-panel">
            <div className="about-facts">
              {facts.map((f) => (
                <div key={f.label} className="about-fact">
                  <small>{f.label}</small>
                  <strong>{f.value}</strong>
                </div>
              ))}
            </div>
            <blockquote className="about-quote">
              “We don’t chase trends. We build websites that still feel sharp
              years after launch — because craft outlasts fashion.”
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
