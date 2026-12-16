"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import { Icon } from "./Icons";
import SiteMock from "./SiteMock";
import { SITES } from "@/lib/projects";

function SiteCard({ site, index }) {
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

  return (
    <article id={`p-${site.slug}`} className={`site ${index % 2 ? "site-flip" : ""}`}>
      <Reveal className="site-visual-wrap" y={60}>
        <div className="site-visual" ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ perspective: 1200 }}>
          <motion.a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${site.name} live`}
            className="browser site-browser"
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          >
            <div className="browser-bar">
              <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
              <span className="browser-url">{site.host}</span>
              <span className="live-pill"><i /> Live</span>
            </div>
            <div className="site-screen"><SiteMock m={site.mock} /></div>
          </motion.a>
          <span className="site-no">0{index + 1}</span>
        </div>
      </Reveal>

      <Reveal className="site-copy" delay={0.1}>
        <span className="eyebrow">{site.cat}</span>
        <h3>{site.name}</h3>
        <p className="site-tagline">{site.tagline}</p>
        <p className="site-blurb">{site.blurb}</p>

        <div className="site-stats">
          {site.stats.map(([v, l]) => (<div key={l}><strong>{v}</strong><small>{l}</small></div>))}
        </div>

        <div className="site-inside">
          <b>{site.sections.length} sections on the home page</b>
          <ol>
            {site.sections.map((s, i) => (
              <li key={s.t}><span>{String(i + 1).padStart(2, "0")}</span>{s.t}</li>
            ))}
          </ol>
        </div>

        <div className="site-btns">
          <a href={site.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Visit live site <Icon name="arrow" size={16} />
          </a>
          <Link href={`/work/${site.slug}`} className="btn btn-ghost">
            Explain every section <Icon name="layers" size={16} />
          </Link>
        </div>
      </Reveal>
    </article>
  );
}

export default function Showcase() {
  return (
    <section id="work" className="section showcase">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow"><Icon name="layers" size={14} /> Our work</span>
          <h2 className="section-title">
            Projects, <span className="gradient-text">live right now</span>
          </h2>
          <p className="section-sub">
            Real businesses, real customers. All {SITES.length} projects below — hover a preview to tilt it, or open the live website.
          </p>
          <nav className="work-jump" aria-label="Jump to a project">
            {SITES.map((s, i) => (
              <a key={s.slug} href={`#p-${s.slug}`}><span>0{i + 1}</span>{s.name}</a>
            ))}
          </nav>
        </Reveal>

        <div className="sites">
          {SITES.map((s, i) => (<SiteCard key={s.slug} site={s} index={i} />))}
        </div>

        <div className="center" style={{ marginTop: "3.4rem" }}>
          <Link href="/work" className="btn btn-ghost">
            Open the Live sites tab <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
