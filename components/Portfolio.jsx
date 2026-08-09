"use client";

import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const projects = [
  {
    title: "NovaBank — Corporate Site",
    cat: "Corporate · Finance",
    span: "wide",
    art: "art-1",
    result: "+212% qualified enquiries",
  },
  {
    title: "OrbitPay — Client Portal",
    cat: "Web App · Fintech",
    span: null,
    art: "art-2",
    result: "60k+ monthly active users",
  },
  {
    title: "Fieldstone — Marketing Site",
    cat: "Brand · Real Estate",
    span: null,
    art: "art-3",
    result: "0.4s load · #1 on SERP",
  },
  {
    title: "VertexLogix — Product Site",
    cat: "SaaS · Technology",
    span: "wide",
    art: "art-4",
    result: "+38% signups in 60 days",
  },
  {
    title: "Meridian — Brand System",
    cat: "Identity · Design System",
    span: null,
    art: "art-5",
    result: "System shipped in 4 weeks",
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
              Work that makes brands{" "}
              <span className="gradient-text">look their best</span>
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
          <div className="preview preview-bank">
            <div className="preview-top">
              <span className="preview-brand">NovaBank</span>
              <span className="preview-chip">Private banking</span>
            </div>
            <h4>Corporate accounts that move with you</h4>
            <p>Open, fund, and manage global treasury from one desk.</p>
            <div className="preview-row">
              <span>Wire in 2 min</span>
              <span>FX at mid-market</span>
              <span>24/7 support</span>
            </div>
          </div>
        )}
        {p.art === "art-2" && (
          <div className="preview preview-dash">
            <aside className="preview-side">
              <b />
              <i /><i /><i /><i />
            </aside>
            <div className="preview-main">
              <div className="preview-stat">
                <small>GMV today</small>
                <strong>$184k</strong>
              </div>
              <div className="preview-stat accent">
                <small>Active merchants</small>
                <strong>2,418</strong>
              </div>
              <div className="preview-bars">
                <span style={{ height: "45%" }} />
                <span style={{ height: "70%" }} />
                <span style={{ height: "55%" }} />
                <span style={{ height: "88%" }} />
                <span style={{ height: "62%" }} />
              </div>
            </div>
          </div>
        )}
        {p.art === "art-3" && (
          <div className="preview preview-estate">
            <div className="preview-estate-frame">
              <span className="preview-estate-glow" />
              <div className="preview-estate-meta">
                <small>Listed · West End</small>
                <strong>$2.4M</strong>
                <em>4 bed · 3 bath · 3,200 sqft</em>
              </div>
            </div>
          </div>
        )}
        {p.art === "art-4" && (
          <div className="preview preview-saas">
            <div className="preview-saas-bar">
              <span /><span /><span />
              <em>vertexlogix.app / trial</em>
            </div>
            <div className="preview-saas-body">
              <h4>Ship product updates your buyers notice</h4>
              <div className="preview-saas-cta">Start free trial</div>
              <div className="preview-saas-metrics">
                <div><strong>+38%</strong><small>trials</small></div>
                <div><strong>4.9★</strong><small>rating</small></div>
                <div><strong>12d</strong><small>to launch</small></div>
              </div>
            </div>
          </div>
        )}
        {p.art === "art-5" && (
          <div className="preview preview-brand">
            <div className="preview-brand-mark">M</div>
            <div className="preview-brand-copy">
              <small>Design system</small>
              <strong>Meridian &amp; Co</strong>
              <p>Type · color · components · motion</p>
            </div>
            <div className="preview-swatches">
              <span /><span /><span /><span />
            </div>
          </div>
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