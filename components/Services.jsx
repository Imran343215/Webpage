"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const services = [
  {
    icon: "globe",
    title: "Corporate & Marketing Sites",
    desc: "Brand-first websites with clear storytelling, scroll animation, and copy that turns visitors into enquiries.",
    tags: ["CMS", "SEO", "Brand"],
    grad: "linear-gradient(135deg, rgb(var(--a1) / 0.9), rgb(var(--a2) / 0.85))",
  },
  {
    icon: "layers",
    title: "B2B & SaaS Websites",
    desc: "Product and company sites that explain complex offers simply — and guide buyers toward demos or sales calls.",
    tags: ["Product", "Landings", "Pipeline"],
    grad: "linear-gradient(135deg, rgb(var(--a2) / 0.9), rgba(46,196,182,0.85))",
  },
  {
    icon: "cart",
    title: "E-commerce Stores",
    desc: "Fast storefronts with smooth checkout, smart search, and design that turns browsers into buyers.",
    tags: ["Headless", "Payments", "UX"],
    grad: "linear-gradient(135deg, rgb(var(--a3) / 0.9), rgba(255,159,28,0.85))",
  },
  {
    icon: "spark",
    title: "Motion & Interaction",
    desc: "Cinematic scroll, micro-interactions, and purposeful animation that make your site feel premium — not noisy.",
    tags: ["Scroll", "UI Motion", "Story"],
    grad: "linear-gradient(135deg, rgba(255,159,28,0.9), rgb(var(--a1) / 0.85))",
  },
  {
    icon: "paint",
    title: "UI/UX & Design Systems",
    desc: "Research-led interfaces and scalable systems so every page, product screen, and campaign stays consistent.",
    tags: ["Research", "Systems", "UI"],
    grad: "linear-gradient(135deg, rgba(46,196,182,0.9), rgb(var(--a2) / 0.85))",
  },
  {
    icon: "code",
    title: "Web Apps & Portals",
    desc: "Custom web apps, client portals, and integrations that connect your website to the tools that run your business.",
    tags: ["Apps", "APIs", "Dashboards"],
    grad: "linear-gradient(135deg, rgb(var(--a1) / 0.9), rgb(var(--a3) / 0.85))",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow">
            <Icon name="spark" size={14} /> What we do
          </span>
          <h2 className="section-title">
            Full-service web design <br className="hide-mobile" />
            <span className="gradient-text">&amp; development</span>
          </h2>
          <p className="section-sub">
            From a new company homepage to a full online store or platform —
            one senior team owns strategy, design, motion, and engineering.
          </p>
        </Reveal>

        <Stagger className="services-grid" gap={0.1}>
          {services.map((s) => (
            <StaggerItem key={s.title}>
              <ServiceCard {...s} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, desc, tags, grad }) {
  return (
    <div
      className="card service-card"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <span className="service-icon" style={{ background: grad }}>
        <Icon name={icon} size={24} />
      </span>
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="service-tags">
        {tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <span className="service-link">
        Explore <Icon name="arrow" size={15} />
      </span>
    </div>
  );
}
