"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Icon } from "./Icons";

const pillars = [
  {
    no: "01",
    kicker: "DESIGN",
    title: "Interfaces buyers remember",
    copy: "Brand-first layouts, design systems and UX that make complex offers simple — and make people trust you in the first five seconds.",
    links: ["UI/UX", "Design systems", "Brand"],
    icon: "paint",
    hue: "linear-gradient(135deg,#7c5cff,#00d4ff)",
  },
  {
    no: "02",
    kicker: "BUILD",
    title: "Websites & apps that sell 24/7",
    copy: "Next.js, Node and clean APIs. Storefronts, booking flows, dashboards and portals — fast, SEO-ready and built to be maintained.",
    links: ["Next.js", "Node / Express", "E-commerce"],
    icon: "code",
    hue: "linear-gradient(135deg,#00d4ff,#2ec4b6)",
  },
  {
    no: "03",
    kicker: "MOTION",
    title: "Scroll, depth & micro-interaction",
    copy: "Cinematic scroll stories, spring physics and tactile hover states. Motion with purpose that guides attention instead of adding noise.",
    links: ["Scroll stories", "Framer Motion", "3D tilt"],
    icon: "spark",
    hue: "linear-gradient(135deg,#ff5fb0,#ff9f1c)",
  },
  {
    no: "04",
    kicker: "AI",
    title: "Agents that talk to your customers",
    copy: "Embedded AI consultants, smart assessments and workflow automation — so customers get answers and recommendations any time of day.",
    links: ["AI assistants", "Recommenders", "Automation"],
    icon: "bolt",
    hue: "linear-gradient(135deg,#ff9f1c,#7c5cff)",
  },
];

export default function Pillars() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], ["0%", "-72%"]);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <section id="services" className="pillars" ref={ref}>
      <div className="pillars-sticky">
        <div className="container pillars-head">
          <div>
            <span className="eyebrow">
              <Icon name="layers" size={14} /> What we do
            </span>
            <h2 className="section-title">
              One team. <span className="gradient-text">Four disciplines.</span>
            </h2>
          </div>
          <div className="pillars-progress" aria-hidden>
            <motion.span style={{ width: bar }} />
          </div>
        </div>

        <motion.div className="pillars-track" style={{ x }}>
          {pillars.map((p) => (
            <article className="pillar" key={p.no}>
              <div className="pillar-glow" style={{ background: p.hue }} />
              <div className="pillar-top">
                <span className="pillar-no">{p.no}</span>
                <span className="pillar-kicker">{p.kicker}</span>
                <span className="pillar-icon">
                  <Icon name={p.icon} size={22} />
                </span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.copy}</p>
              <ul>
                {p.links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
