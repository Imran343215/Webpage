"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const pillars = [
  {
    icon: "paint",
    title: "Design that feels premium",
    desc: "Typography, layout, and visual craft that make your brand look established — even if you just launched.",
  },
  {
    icon: "spark",
    title: "Motion with intention",
    desc: "Scroll stories and micro-interactions that guide attention. Beautiful, yes — but always in service of clarity.",
  },
  {
    icon: "bolt",
    title: "Built for real performance",
    desc: "Fast loads, strong SEO foundations, and clean code so your site ranks, converts, and stays easy to maintain.",
  },
  {
    icon: "shield",
    title: "One team, no hand-offs",
    desc: "Strategy, design, and engineering stay with the same people — fewer gaps, sharper results, clearer ownership.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="section">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow">
            <Icon name="heart" size={14} /> Why Webscape
          </span>
          <h2 className="section-title">
            Not another template shop —{" "}
            <span className="gradient-text">a craft studio</span>
          </h2>
          <p className="section-sub">
            We treat every website as a product: researched, designed, animated,
            and engineered to represent your business at its best.
          </p>
        </Reveal>

        <Stagger className="why-grid" gap={0.12}>
          {pillars.map((p) => (
            <StaggerItem key={p.title}>
              <article className="card why-card">
                <span className="why-icon">
                  <Icon name={p.icon} size={22} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
