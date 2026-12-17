"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, EASE } from "./Reveal";
import { Icon } from "./Icons";
import SiteMock from "./SiteMock";
import FxCanvas from "./FxCanvas";
import { useTheme } from "./ThemeProvider";
import { useAnim } from "./AnimationProvider";
import { PROJECTS, PROJECT_TYPES } from "@/lib/projects";

export default function WorkIndex() {
  const { theme, fx } = useTheme();
  const { hero } = useAnim();
  const heroFx = hero === "default" ? theme : hero;
  const [filter, setFilter] = useState("All");
  const list = PROJECTS.filter((p) => filter === "All" || p.type === filter);
  const words = ["Live", "sites"];

  return (
    <main>
      <section className="contact-hero work-hero">
        <div className="aurora" />
        <FxCanvas key={heroFx + theme + fx} themeId={heroFx} level={fx} className="hero-fx" />
        <div className="container contact-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>Live sites</b></nav>
          <h1 className="hero-title">
            {words.map((w, i) => (
              <span key={w} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}>
                <motion.span style={{ display: "inline-block" }} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.1 }} className={i === 1 ? "gradient-text" : ""}>{w}&nbsp;</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="contact-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            Five real websites, open in detail — every section of each page explained, the key pages linked and a live preview.
          </motion.p>
        </div>
      </section>

      <section className="section work-list">
        <div className="container">
          <div className="work-filters" role="tablist" aria-label="Filter projects">
            {PROJECT_TYPES.map((t) => (
              <button key={t} role="tab" aria-selected={filter === t} className={`chip ${filter === t ? "on" : ""}`} onClick={() => setFilter(t)}>{t}</button>
            ))}
          </div>

          <motion.div layout className="work-grid">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.article
                  layout
                  key={p.slug}
                  className="wk-card"
                  initial={{ opacity: 0, scale: 0.94, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.5, ease: EASE, delay: i * 0.05 }}
                >
                  <Link href={`/work/${p.slug}`} className="wk-visual" aria-label={`${p.name} details`}>
                    <div className="browser site-browser">
                      <div className="browser-bar">
                        <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
                        <span className="browser-url">{p.host}</span>
                        <span className="live-pill"><i /> Live</span>
                      </div>
                      <div className="site-screen"><SiteMock m={p.mock} /></div>
                    </div>
                  </Link>
                  <div className="wk-body">
                    <span className="eyebrow">{p.cat}</span>
                    <h3>{p.name}</h3>
                    <p className="wk-tag">{p.tagline}</p>
                    <div className="wk-meta">
                      <span><Icon name="layers" size={14} /> {p.sections.length} sections</span>
                      <span><Icon name="globe" size={14} /> {p.pages.length} key {p.pages.length === 1 ? "page" : "pages"}</span>
                    </div>
                    <div className="site-btns">
                      <Link href={`/work/${p.slug}`} className="btn btn-primary">View details <Icon name="arrow" size={15} /></Link>
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Visit live ↗</a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
