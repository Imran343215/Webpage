"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Icon } from "./Icons";
import { EASE } from "./Reveal";

const headline = ["Websites", "that", "make", "people", "say", "wow."];

const particles = [
  { top: "18%", left: "12%", delay: 0, size: 6 },
  { top: "30%", left: "82%", delay: 1.2, size: 8, color: "var(--accent)" },
  { top: "62%", left: "8%", delay: 0.6, size: 5, color: "var(--accent-3)" },
  { top: "72%", left: "88%", delay: 1.8, size: 7 },
  { top: "12%", left: "60%", delay: 2.4, size: 5, color: "var(--accent)" },
  { top: "82%", left: "42%", delay: 0.9, size: 6, color: "var(--accent-3)" },
];

export default function Hero() {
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
          B2B &amp; E-commerce Web Studio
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
          We design and engineer high-converting websites and B2B platforms for
          companies that want to be remembered. Strategy, story, and speed —
          shipped in weeks, not months.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2, ease: EASE }}
          className="hero-cta"
        >
          <a href="#contact" className="btn btn-primary">
            Get a free audit <Icon name="arrow" size={16} />
          </a>
          <a href="#work" className="btn btn-ghost">
            <Icon name="play" size={16} /> See our work
          </a>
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
                yourcompany.com
              </span>
            </div>
            <div className="browser-body">
              <div className="skel-nav">
                <span className="skel-dot" />
                <div className="skel-links">
                  <i /><i /><i /><i />
                </div>
                <span className="skel-pill" />
              </div>
              <div className="skel-line" style={{ width: "62%" }} />
              <div className="skel-line" style={{ width: "80%" }} />
              <div className="skel-line" style={{ width: "46%" }} />
              <div className="skel-ctas">
                <span className="skel-btn1" />
                <span className="skel-btn2" />
              </div>
              <div className="skel-cards">
                <span /><span /><span />
              </div>
              <div className="skel-glow" />
            </div>

            <motion.div
              className="floating-badge badge-conv"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3.1, type: "spring", stiffness: 200, damping: 14 }}
            >
              <span className="badge-icon" style={{ background: "rgba(0,212,255,0.15)", color: "var(--accent-2)" }}>
                <Icon name="chart" size={16} />
              </span>
              <div>
                <strong>+38%</strong>
                <small>conversion rate</small>
              </div>
            </motion.div>

            <motion.div
              className="floating-badge badge-speed"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 3.4, type: "spring", stiffness: 200, damping: 14 }}
            >
              <span className="badge-icon" style={{ background: "rgba(255,95,176,0.15)", color: "var(--accent-3)" }}>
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