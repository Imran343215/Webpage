"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const steps = [
  {
    no: "01",
    title: "Discover & Strategize",
    desc: "We audit your market, competitors and funnel. Then we define the positioning and success metrics that matter.",
    icon: "search",
  },
  {
    no: "02",
    title: "Design the Experience",
    desc: "Wireframes evolve into polished, animated interfaces — validated with real users before a single line of code.",
    icon: "paint",
  },
  {
    no: "03",
    title: "Engineer for Speed",
    desc: "Clean, accessible, SEO-ready builds. We ship fast, test everything, and obsess over every millisecond.",
    icon: "code",
  },
  {
    no: "04",
    title: "Launch & Grow",
    desc: "We go live together, then monitor, iterate and optimize. Your site improves the day after launch — and every day after.",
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
            From first call to <span className="gradient-text">launch day</span>
          </h2>
          <p className="section-sub">
            A transparent four-step process designed to keep your team in the
            loop and your launch date in view.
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