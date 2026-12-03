"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";
import Magnetic from "./Magnetic";

const plans = [
  {
    name: "Launch",
    for: "MVPs & marketing sites",
    time: "2–4 weeks",
    features: ["Design + build in Next.js", "Responsive, SEO-ready", "CMS or admin panel", "30 days of support"],
  },
  {
    name: "Scale",
    for: "SaaS, platforms & stores",
    time: "6–12 weeks",
    hot: true,
    features: ["Custom backend & APIs", "Auth, roles & payments", "AI features & automation", "Analytics + CI/CD", "90 days of support"],
  },
  {
    name: "Enterprise",
    for: "Complex, long-term products",
    time: "Roadmap-based",
    features: ["Dedicated product team", "Architecture & security review", "SLA & 24/7 monitoring", "Integrations & migrations"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow"><Icon name="star" size={14} /> Engagement</span>
          <h2 className="section-title">
            Pick a plan, <span className="gradient-text">or invent your own</span>
          </h2>
          <p className="section-sub">Every project is scoped and quoted individually — these are the three shapes most of our work takes.</p>
        </Reveal>

        <Stagger className="plans">
          {plans.map((p) => (
            <StaggerItem key={p.name}>
              <div className={`plan ${p.hot ? "plan-hot" : ""}`}>
                {p.hot && <span className="plan-badge">Most popular</span>}
                <h3>{p.name}</h3>
                <p className="plan-for">{p.for}</p>
                <div className="plan-time"><small>Typical delivery</small><strong>{p.time}</strong></div>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}><Icon name="check" size={15} /> {f}</li>
                  ))}
                </ul>
                <Magnetic className="plan-cta">
                  <a href="#contact" className={`btn ${p.hot ? "btn-primary" : "btn-ghost"}`}>
                    Get a quote <Icon name="arrow" size={15} />
                  </a>
                </Magnetic>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
