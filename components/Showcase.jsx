"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Reveal, EASE } from "./Reveal";
import { Icon } from "./Icons";
import Link from "next/link";
import SiteMock from "./SiteMock";
import { SITES } from "@/lib/projects";



export default function Showcase() {
  const [i, setI] = useState(0);
  const site = SITES[i];

  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 18 });
  const sy = useSpring(my, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };
  const next = () => setI((v) => (v + 1) % SITES.length);

  return (
    <section id="work" className="section showcase">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow"><Icon name="layers" size={14} /> Our work</span>
          <h2 className="section-title">
            Projects, <span className="gradient-text">live right now</span>
          </h2>
          <p className="section-sub">
            Real businesses, real customers. Hover to tilt the preview, pick a project below, or open the live website.
          </p>
        </Reveal>

        <div className="stage">
          <div className="stage-main">
            <div className="site-visual" ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ perspective: 1200 }}>
              <AnimatePresence mode="wait">
                <motion.a
                  key={site.id}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${site.name} live`}
                  className="browser site-browser"
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <div className="browser-bar">
                    <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
                    <span className="browser-url">{site.host}</span>
                    <span className="live-pill"><i /> Live</span>
                  </div>
                  <div className="site-screen"><SiteMock m={site.mock} /></div>
                </motion.a>
              </AnimatePresence>
              <span className="site-no">0{i + 1}</span>
            </div>

            <div className="site-copy">
              <AnimatePresence mode="wait">
                <motion.div
                  key={site.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <span className="eyebrow">{site.cat}</span>
                  <h3>{site.name}</h3>
                  <p className="site-tagline">{site.tagline}</p>
                  <p className="site-blurb">{site.blurb}</p>
                  <div className="site-stats">
                    {site.stats.map(([v, l]) => (<div key={l}><strong>{v}</strong><small>{l}</small></div>))}
                  </div>
                  <ul className="site-tags">{site.tags.map((t) => (<li key={t}>{t}</li>))}</ul>
                  <div className="site-btns">
                    <a href={site.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Visit live site <Icon name="arrow" size={16} />
                    </a>
                    <Link href={`/work/${site.id}`} className="btn btn-ghost">
                      See every section <Icon name="layers" size={16} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="stage-tabs" role="tablist" aria-label="Projects">
            {SITES.map((s, k) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={k === i}
                className={`stab ${k === i ? "on" : ""}`}
                onClick={() => setI(k)}
              >
                <span>0{k + 1}</span>
                <b>{s.name}</b>
                <small>{s.cat}</small>
                <i className="stab-bar" onAnimationEnd={k === i ? next : undefined} />
              </button>
            ))}
          </div>
        </div>

        <div className="center" style={{ marginTop: "2.4rem" }}>
          <Link href="/work" className="btn btn-ghost">
            Open the Live sites tab <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
