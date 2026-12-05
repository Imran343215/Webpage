"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const industries = [
  {
    icon: "code",
    name: "SaaS & technology",
    detail: "Make complex products feel clear, credible and easy to adopt.",
    tags: ["Product sites", "SaaS", "Platforms"],
  },
  {
    icon: "cart",
    name: "Commerce & retail",
    detail: "Build storefronts that make discovery and checkout feel effortless.",
    tags: ["E-commerce", "Catalogues", "Payments"],
  },
  {
    icon: "heart",
    name: "Health & wellness",
    detail: "Create thoughtful experiences where trust and clarity come first.",
    tags: ["Clinics", "Wellness", "HealthTech"],
  },
  {
    icon: "chart",
    name: "Finance & fintech",
    detail: "Turn detailed services into confident, straightforward journeys.",
    tags: ["Fintech", "Banking", "Insurance"],
  },
  {
    icon: "globe",
    name: "Property & real estate",
    detail: "Help people explore places, compare options and take the next step.",
    tags: ["Property", "Hospitality", "Architecture"],
  },
  {
    icon: "layers",
    name: "Professional services",
    detail: "Give expert teams a sharper digital presence and a clearer story.",
    tags: ["Consulting", "Legal", "Education"],
  },
];

export default function Industries() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="industries" className="section industries-section">
      <div className="container">
        <div className="industry-heading">
          <Reveal>
            <span className="eyebrow"><Icon name="globe" size={14} /> Built for many worlds</span>
            <h2 className="section-title">
              One studio. <span className="gradient-text">Different challenges.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="section-sub">
              We shape the experience around your audience, your business model and the way your
              customers make decisions.
            </p>
          </Reveal>
        </div>

        <Stagger className="industry-grid" gap={0.08}>
          {industries.map((industry, index) => (
            <StaggerItem key={industry.name}>
              <motion.article
                className="industry-card"
                whileHover={reduceMotion ? undefined : { y: -8, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
              >
                <div className="industry-top">
                  <span className="industry-icon"><Icon name={industry.icon} size={22} /></span>
                  <span className="industry-number">0{index + 1}</span>
                </div>
                <h3>{industry.name}</h3>
                <p>{industry.detail}</p>
                <div className="industry-tags">
                  {industry.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <span className="industry-orbit" aria-hidden="true" />
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
