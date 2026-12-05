"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const disciplines = [
  {
    icon: "search",
    number: "01",
    name: "Strategy",
    detail: "Find the story, audience and priorities that give the project direction.",
    tags: "Research · Positioning",
  },
  {
    icon: "paint",
    number: "02",
    name: "Design",
    detail: "Turn that direction into a distinct, accessible and useful experience.",
    tags: "Brand · Product · Motion",
  },
  {
    icon: "code",
    number: "03",
    name: "Engineering",
    detail: "Build the real thing to be fast, responsive and ready to grow.",
    tags: "Web · Apps · Integrations",
  },
];

export default function StudioTeam() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="team" className="section team-section">
      <div className="container team-grid">
        <Reveal className="team-intro">
          <span className="eyebrow"><Icon name="spark" size={14} /> The people behind the work</span>
          <h2 className="section-title">
            Small team. <span className="gradient-text">Shared ownership.</span>
          </h2>
          <p className="section-sub">
            Strategy, design and engineering stay close from the first conversation through
            launch. You work directly with the people shaping and building your project.
          </p>
          <a className="btn btn-ghost" href="#contact">
            Meet us on a call <Icon name="arrow" size={16} />
          </a>
          <div className="team-orbit" aria-hidden="true">
            <span className="team-orbit-core"><Icon name="spark" size={23} /></span>
            <i className="team-orbit-dot dot-one" />
            <i className="team-orbit-dot dot-two" />
            <i className="team-orbit-dot dot-three" />
          </div>
        </Reveal>

        <Stagger className="team-roles" gap={0.12}>
          {disciplines.map((discipline) => (
            <StaggerItem key={discipline.number}>
              <motion.article
                className="team-role"
                whileHover={reduceMotion ? undefined : { x: 8 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
              >
                <span className="team-role-number">{discipline.number}</span>
                <span className="team-icon"><Icon name={discipline.icon} size={21} /></span>
                <div>
                  <h3>{discipline.name}</h3>
                  <p>{discipline.detail}</p>
                  <small>{discipline.tags}</small>
                </div>
                <Icon name="arrow" size={17} className="team-role-arrow" />
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
