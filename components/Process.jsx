"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const steps = [
  {
    no: "01",
    title: "Discover & strategize",
    desc: "We learn your brand, audience, and goals — then define the structure, messaging, and success metrics for the build.",
    icon: "search",
  },
  {
    no: "02",
    title: "Design the experience",
    desc: "Wireframes become polished, animated interfaces — reviewed with you before we write production code.",
    icon: "paint",
  },
  {
    no: "03",
    title: "Build & refine",
    desc: "Clean, fast, accessible development with purposeful motion. We test across devices and obsess over the details.",
    icon: "code",
  },
  {
    no: "04",
    title: "Launch & support",
    desc: "We go live together, hand over clear docs, and stay available for iteration, content updates, and growth.",
    icon: "rocket",
  },
];

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow">
            <Icon name="layers" size={14} /> How we work
          </span>
          <h2 className="section-title">
            From first brief to a confident{" "}
            <span className="gradient-text">launch</span>
          </h2>
          <p className="section-sub">
            A transparent process designed for clear milestones, fast feedback,
            and a launch date you can actually plan around.
          </p>
        </Reveal>

        <Stagger className="process-grid" gap={0.15}>
          {steps.map((s, i) => (
            <StaggerItem key={s.no} className="process-step">
              <div className="process-top">
                <span className="process-no">{s.no}</span>
                <span className="process-icon">
                  <Icon name={s.icon} size={22} />
                </span>
                {i < steps.length - 1 && <span className="process-connector" />}
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
