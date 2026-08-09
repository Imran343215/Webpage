"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue, useTransform, motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const stats = [
  { value: 240, suffix: "+", label: "Websites launched", icon: "globe" },
  { value: 98, suffix: "%", label: "Client retention", icon: "heart" },
  { value: 3.2, suffix: "x", label: "Avg. conversion lift", icon: "chart", decimals: 1 },
  { value: 14, suffix: "", label: "Industry awards", icon: "star" },
];

function Counter({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => v.toFixed(decimals));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [inView, mv, value]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="center" style={{ marginBottom: "3.5rem" }}>
          <Reveal>
            <span className="eyebrow">
              <Icon name="chart" size={14} /> Results that speak
            </span>
          </Reveal>
        </div>

        <Stagger className="stats-grid">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="card stat-card">
              <span className="stat-icon">
                <Icon name={s.icon} size={24} />
              </span>
              <div className="stat-value">
                <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
              </div>
              <p className="stat-label">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}