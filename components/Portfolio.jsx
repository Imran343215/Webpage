"use client";

import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const projects = [
  {
    title: "NovaBank — Corporate Site",
    cat: "B2B · Financial",
    span: "wide",
    art: "art-1",
    result: "+212% qualified demo requests",
  },
  {
    title: "OrbitPay — Merchant Portal",
    cat: "B2B Platform · Fintech",
    span: null,
    art: "art-2",
    result: "60k+ monthly active users",
  },
  {
    title: "Fieldstone — Real Estate",
    cat: "Marketing Site",
    span: null,
    art: "art-3",
    result: "0.4s page load · #1 on SERP",
  },
  {
    title: "VertexLogix — SaaS Landing",
    cat: "B2B · Tech",
    span: "wide",
    art: "art-4",
    result: "+38% trial signups in 60 days",
  },
  {
    title: "Meridian & Co — Brand Refresh",
    cat: "Corporate · Design System",
    span: null,
    art: "art-5",
    result: "Rebrand shipped in 4 weeks",
  },
];

export default function Portfolio() {
  return (
    <section id="work" className="section">
      <div className="container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "1.5rem",
            marginBottom: "3rem",
          }}
        >
          <Reveal>
            <span className="eyebrow">
              <Icon name="layers" size={14} /> Selected work
            </span>
            <h2 className="section-title">
              Projects that move <span className="gradient-text">revenue</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <a href="#contact" className="btn btn-ghost">
              All case studies <Icon name="arrow" size={15} />
            </a>
          </Reveal>
        </div>

        <Stagger className="work-grid" gap={0.12}>
          {projects.map((p, i) => (
            <StaggerItem
              key={p.title}
              className={`work-item ${p.span ? "span-wide" : ""}`}
            >
              <WorkCard p={p} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function WorkCard({ p, index }) {
  return (
    <motion.a
      href="#contact"
      className={`card work-card art-shell ${p.art}`}
      whileHover="hover"
      initial="rest"
      animate="rest"
      style={{ display: "block" }}
    >
      <div className="art">
        {p.art === "art-1" && (
          <>
            <div className="art-nav" />
            <div className="art-hero" />
            <div className="art-cards">
              <span /><span /><span />
            </div>
            <span className="art-coord c1" />
            <span className="art-coord c2" />
          </>
        )}
        {p.art === "art-2" && (
          <>
            <div className="art-side" />
            <div className="art-widget w1" />
            <div className="art-widget w2" />
            <div className="art-bars">
              <span /><span /><span /><span />
            </div>
          </>
        )}
        {p.art === "art-3" && (
          <>
            <div className="art-arch" />
            <div className="art-window win1" />
            <div className="art-window win2" />
            <div className="art-row row1" />
          </>
        )}
        {p.art === "art-4" && (
          <>
            <div className="art-dash" />
            <div className="art-line-grad" />
            <span className="art-coord c1" />
            <span className="art-coord c2" />
            <span className="art-coord c3" />
          </>
        )}
        {p.art === "art-5" && (
          <>
            <div className="art-grid-box" />
            <div className="art-circle-big" />
            <div className="art-line-art la1" />
            <div className="art-line-art la2" />
          </>
        )}
      </div>

      <motion.div
        className="work-meta"
        variants={{
          rest: { y: 0 },
          hover: { y: -6 },
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <h3 className="work-title">{p.title}</h3>
          <p className="work-cat">{p.cat}</p>
        </div>
        <div className="work-result">
          <Icon name="chart" size={15} />
          {p.result}
        </div>
      </motion.div>
      <span className="work-no">0{index + 1}</span>
    </motion.a>
  );
}