"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import { Icon } from "./Icons";

// Three counter-rotating rings of technologies around a glowing core.
const rings = [
  { r: 120, dur: 26, dir: 1, items: ["React", "Next.js", "TypeScript", "Tailwind"] },
  { r: 205, dur: 40, dir: -1, items: ["Node.js", "Express", "GraphQL", "REST", "WebSockets", "Redis"] },
  { r: 290, dur: 58, dir: 1, items: ["PostgreSQL", "MongoDB", "AWS", "Docker", "OpenAI", "LangChain", "Vercel", "CI/CD"] },
];

export default function TechOrbit() {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const rotX = useTransform(sy, [-0.5, 0.5], [12, -12]);

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <section id="stack" className="section stack-section">
      <div className="container stack-grid">
        <Reveal className="stack-copy">
          <span className="eyebrow">
            <Icon name="code" size={14} /> Our stack
          </span>
          <h2 className="section-title">
            Modern tech, <span className="gradient-text">battle-tested</span> in production
          </h2>
          <p className="section-sub" style={{ textAlign: "left", margin: 0 }}>
            We pick the right tools for each product — typed end-to-end, observable, secure and easy to
            hand over. Move your cursor over the orbit to tilt it.
          </p>
          <ul className="stack-points">
            <li><Icon name="check" size={16} /> Type-safe from database to UI</li>
            <li><Icon name="check" size={16} /> CI/CD, previews and one-click rollbacks</li>
            <li><Icon name="check" size={16} /> AI features wired in with guardrails</li>
          </ul>
        </Reveal>

        <div className="orbit-stage" ref={ref} onMouseMove={onMove} onMouseLeave={reset}>
          <motion.div className="orbit" style={{ rotateX: rotX, rotateY: rotY }}>
            <div className="orbit-core">
              <span className="orbit-core-ring" />
              <Icon name="bolt" size={34} />
            </div>
            {rings.map((ring, ri) => (
              <div
                key={ri}
                className="orbit-ring"
                style={{
                  "--r": `${ring.r}px`,
                  "--dur": `${ring.dur}s`,
                  "--dir": ring.dir === 1 ? "normal" : "reverse",
                  width: ring.r * 2,
                  height: ring.r * 2,
                }}
              >
                {ring.items.map((name, i) => {
                  const a = (360 / ring.items.length) * i;
                  return (
                    <span key={name} className="orbit-slot" style={{ "--a": `${a}deg` }}>
                      <span className="orbit-chip" style={{ animationDirection: ring.dir === 1 ? "normal" : "reverse" }}>
                        {name}
                      </span>
                    </span>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
