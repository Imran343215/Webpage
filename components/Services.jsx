"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const services = [
  {
    icon: "globe",
    title: "Corporate & Marketing Sites",
    desc: "Brand-first websites that tell your story with cinematic design, scroll animations and copy that converts.",
    tags: ["CMS", "SEO", "Animations"],
    grad: "linear-gradient(135deg, rgba(124,92,255,0.9), rgba(0,212,255,0.85))",
  },
  {
    icon: "layers",
    title: "B2B Platforms & Portals",
    desc: "Client portals, dashboards and multi-vendor platforms — built for complex workflows with enterprise-grade security.",
    tags: ["Portals", "Dashboards", "SaaS"],
    grad: "linear-gradient(135deg, rgba(0,212,255,0.9), rgba(46,196,182,0.85))",
  },
  {
    icon: "cart",
    title: "E-commerce Stores",
    desc: "Blazing-fast storefronts with frictionless checkout, smart search and tools that turn browsers into buyers.",
    tags: ["Headless", "Payments", "Analytics"],
    grad: "linear-gradient(135deg, rgba(255,95,176,0.9), rgba(255,159,28,0.85))",
  },
  {
    icon: "paint",
    title: "UI/UX & Design Systems",
    desc: "Research-led interfaces and scalable design systems that keep your product consistent across every touchpoint.",
    tags: ["Research", "Prototyping", "Systems"],
    grad: "linear-gradient(135deg, rgba(255,159,28,0.9), rgba(124,92,255,0.85))",
  },
  {
    icon: "rocket",
    title: "Performance & CRO",
    desc: "We measure, test and tune — so your site loads in milliseconds and every visit is pushed toward conversion.",
    tags: ["A/B Testing", "Speed", "CRO"],
    grad: "linear-gradient(135deg, rgba(46,196,182,0.9), rgba(0,212,255,0.85))",
  },
  {
    icon: "code",
    title: "Web Apps & Integrations",
    desc: "Custom web applications and API integrations that connect your marketing site to the systems that run your business.",
    tags: ["APIs", "Automation", "Custom"],
    grad: "linear-gradient(135deg, rgba(124,92,255,0.9), rgba(255,95,176,0.85))",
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
            Everything your brand needs <br className="hide-mobile" />
            <span className="gradient-text">to win online</span>
          </h2>
          <p className="section-sub">
            From a bold new homepage to a full B2B platform — one senior team,
            zero hand-offs, delivered with the polish your business deserves.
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