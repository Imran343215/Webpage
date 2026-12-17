"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Icon } from "./Icons";
import { EASE } from "./Reveal";
import Magnetic from "./Magnetic";
import FxCanvas from "./FxCanvas";
import { useTheme } from "./ThemeProvider";
import { useAnim } from "./AnimationProvider";

const headline = ["Software", "that", "ships", "fast", "&", "scales."];

const particles = [
  { top: "18%", left: "12%", delay: 0, size: 6 },
  { top: "30%", left: "82%", delay: 1.2, size: 8, color: "var(--accent)" },
  { top: "62%", left: "8%", delay: 0.6, size: 5, color: "var(--accent-3)" },
  { top: "72%", left: "88%", delay: 1.8, size: 7 },
  { top: "12%", left: "60%", delay: 2.4, size: 5, color: "var(--accent)" },
  { top: "82%", left: "42%", delay: 0.9, size: 6, color: "var(--accent-3)" },
];

export default function Hero() {
  const { theme, fx } = useTheme();
  const { hero } = useAnim();
  const heroFx = hero === "default" ? theme : hero;
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const mockX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const mockY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const blurX = useTransform(sx, [-0.5, 0.5], [12, -12]);
  const blurY = useTransform(sy, [-0.5, 0.5], [8, -8]);

  const onMouseMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMouseMove}
      className="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "8rem 0 4rem",
        overflow: "hidden",
      }}
    >
      <div className="aurora" />
      <FxCanvas key={heroFx + theme + fx} themeId={heroFx} level={fx} className="hero-fx" />
      <div className="hero-halo" />
      <div className="grid-overlay" />

      {particles.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color || "var(--accent-2)",
            animationDelay: `${p.delay}s`,
            animationDuration: `${5 + i}s`,
            zIndex: -1,
          }}
        />
      ))}

      <div className="container hero-inner">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="eyebrow"
        >
          <Icon name="spark" size={14} />
          Design &amp; development studio
        </motion.div>

        <h1 className="hero-title" aria-label={headline.join(" ")}>
          {headline.map((word, i) => (
            <span key={i} className="hero-word" style={{ overflow: "hidden", display: "inline-block" }}>
              <motion.span
                style={{ display: "inline-block" }}
                initial={{ y: "115%", rotate: 4, opacity: 0 }}
                animate={{ y: "0%", rotate: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.65 + i * 0.1, ease: EASE }}
                className={
                  i === 0 || i === headline.length - 1 ? "gradient-text" : ""
                }
              >
                {word}
              </motion.span>
              {i < headline.length - 1 && <span>&nbsp;</span>}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8, ease: EASE }}
          className="hero-sub"
        >
          Custom software, AI products, SaaS platforms and high-converting web apps for ambitious brands.
          Strategy, cinematic motion and clean engineering under one roof —
          live proof below.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2, ease: EASE }}
          className="hero-cta"
        >
          <Magnetic>
            <a href="#contact" className="btn btn-primary">
              Start a project <Icon name="arrow" size={16} />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#work" className="btn btn-ghost">
              <Icon name="play" size={16} /> See live sites
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.3, ease: EASE }}
          className="hero-mock"
        >
          <motion.div style={{ x: mockX, y: mockY }} className="browser">
            <div className="browser-bar">
              <span className="dot dot-r" />
              <span className="dot dot-y" />
              <span className="dot dot-g" />
              <span className="browser-url">
                <Icon name="search" size={13} style={{ opacity: 0.6 }} />
                yourbrand.com
              </span>
            </div>
            <div className="browser-body">
              <div className="mock-nav">
                <span className="mock-logo">
                  <span className="mock-logo-mark" />
                  Apex
                </span>
                <nav className="mock-links" aria-hidden>
                  <span>Work</span>
                  <span>Services</span>
                  <span>About</span>
                  <span>Contact</span>
                </nav>
                <span className="mock-nav-cta">Get started</span>
              </div>

              <div className="mock-hero">
                <div className="mock-hero-copy">
                  <p className="mock-kicker">Brand experience</p>
                  <h3 className="mock-headline">
                    A website that feels as strong as your brand.
                  </h3>
                  <p className="mock-sub">
                    Beautiful design, smooth motion, and pages built to convert.
                  </p>
                  <div className="mock-ctas">
                    <span className="mock-btn-primary">Explore work</span>
                    <span className="mock-btn-ghost">Our process</span>
                  </div>
                </div>
                <div className="mock-hero-panel" aria-hidden>
                  <div className="mock-panel-head">
                    <span>Engagement</span>
                    <strong>+54%</strong>
                  </div>
                  <div className="mock-chart">
                    <span style={{ height: "42%" }} />
                    <span style={{ height: "58%" }} />
                    <span style={{ height: "48%" }} />
                    <span style={{ height: "72%" }} />
                    <span style={{ height: "64%" }} />
                    <span style={{ height: "88%" }} />
                    <span style={{ height: "76%" }} />
                  </div>
                </div>
              </div>

              <div className="mock-features">
                <article className="mock-feature">
                  <span className="mock-feature-icon" style={{ color: "var(--accent-2)" }}>
                    <Icon name="bolt" size={16} />
                  </span>
                  <strong>Any industry</strong>
                  <p>Corporate, shop, SaaS, or startup.</p>
                </article>
                <article className="mock-feature">
                  <span className="mock-feature-icon" style={{ color: "var(--accent)" }}>
                    <Icon name="chart" size={16} />
                  </span>
                  <strong>Built to convert</strong>
                  <p>Design that drives real enquiries.</p>
                </article>
                <article className="mock-feature">
                  <span className="mock-feature-icon" style={{ color: "var(--accent-3)" }}>
                    <Icon name="spark" size={16} />
                  </span>
                  <strong>Motion with purpose</strong>
                  <p>Animation that elevates the story.</p>
                </article>
              </div>
              <div className="mock-glow" />
            </div>

            <motion.div
              className="floating-badge badge-conv"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3.1, type: "spring", stiffness: 200, damping: 14 }}
            >
              <span className="badge-icon" style={{ background: "rgb(var(--a2) / 0.15)", color: "var(--accent-2)" }}>
                <Icon name="chart" size={16} />
              </span>
              <div>
                <strong>+54%</strong>
                <small>engagement</small>
              </div>
            </motion.div>

            <motion.div
              className="floating-badge badge-speed"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3.4, type: "spring", stiffness: 200, damping: 14 }}
            >
              <span className="badge-icon" style={{ background: "rgb(var(--a3) / 0.15)", color: "var(--accent-3)" }}>
                <Icon name="bolt" size={16} />
              </span>
              <div>
                <strong>0.6s</strong>
                <small>load time</small>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.span
        aria-hidden
        style={{ x: blurX, y: blurY, zIndex: -2 }}
        className="hero-blob"
      />
    </section>
  );
}