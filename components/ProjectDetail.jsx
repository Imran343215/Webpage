"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Reveal, Stagger, StaggerItem, EASE } from "./Reveal";
import { Icon } from "./Icons";
import Magnetic from "./Magnetic";
import SiteMock from "./SiteMock";

const DEVICES = { desktop: 1280, tablet: 820, mobile: 390 };

function TiltBrowser({ project }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 18 });
  const sy = useSpring(my, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  return (
    <div
      ref={ref}
      style={{ perspective: 1200 }}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
    >
      <motion.a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="browser site-browser"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        aria-label={`Open ${project.name} live`}
      >
        <div className="browser-bar">
          <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
          <span className="browser-url">{project.host}</span>
          <span className="live-pill"><i /> Live</span>
        </div>
        <div className="site-screen"><SiteMock m={project.mock} /></div>
      </motion.a>
    </div>
  );
}

// Sticky miniature of the page: one block per section, the one being read lights up.
function PageMap({ project, active, onPick }) {
  const { a, b } = project.mock.p;
  return (
    <div className="pmap" style={{ "--pa": a, "--pb": b }}>
      <div className="pmap-head"><i /><i /><i /><span>{project.host}</span></div>
      <div className="pmap-body">
        {project.sections.map((s, i) => (
          <button
            key={s.t}
            type="button"
            className={`pmap-block ${i === active ? "on" : ""} ${i < active ? "seen" : ""}`}
            style={{ "--w": `${55 + ((i * 37) % 45)}%` }}
            onClick={() => onPick(i)}
            aria-label={`Jump to ${s.t}`}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            <em>{s.t}</em>
          </button>
        ))}
      </div>
      <div className="pmap-foot">Section {active + 1} of {project.sections.length}</div>
    </div>
  );
}

export default function ProjectDetail({ project, prev, next }) {
  const [active, setActive] = useState(0);
  const [device, setDevice] = useState("desktop");
  const [loadLive, setLoadLive] = useState(false);
  const [cw, setCw] = useState(900);
  const refs = useRef([]);
  const boxRef = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i));
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [project.slug]);

  useEffect(() => {
    if (!boxRef.current) return;
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width));
    ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);

  const pick = (i) => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
  const dw = DEVICES[device];
  const scale = Math.min(1, cw / dw);
  const H = 640;

  return (
    <main className="pd" style={{ "--pa": project.mock.p.a, "--pb": project.mock.p.b }}>
      {/* ---------- hero ---------- */}
      <section className="pd-hero">
        <div className="aurora" />
        <div className="container pd-hero-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span>/</span><Link href="/work">Live sites</Link><span>/</span><b>{project.name}</b>
            </nav>
            <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>{project.cat}</motion.span>
            <h1 className="pd-title">{project.name}</h1>
            <p className="pd-tagline">{project.tagline}</p>
            <p className="pd-lead">{project.overview}</p>
            <div className="pd-cta">
              <Magnetic><a className="btn btn-primary" href={project.url} target="_blank" rel="noopener noreferrer">Visit live site <Icon name="arrow" size={16} /></a></Magnetic>
              <Magnetic><a className="btn btn-ghost" href="#sections"><Icon name="layers" size={16} /> See all {project.sections.length} sections</a></Magnetic>
            </div>
          </div>
          <TiltBrowser project={project} />
        </div>
      </section>

      {/* ---------- stats + glance ---------- */}
      <section className="section pd-glance">
        <div className="container pd-glance-grid">
          <Stagger className="pd-stats">
            {project.stats.map(([v, l]) => (
              <StaggerItem key={l}><div className="pd-stat"><strong>{v}</strong><small>{l}</small></div></StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <dl className="pd-dl">
              <div><dt>Type</dt><dd>{project.type}</dd></div>
              <div><dt>Built for</dt><dd>{project.audience}</dd></div>
              <div><dt>Website</dt><dd><a href={project.url} target="_blank" rel="noopener noreferrer">{project.host} ↗</a></dd></div>
              <div><dt>On the home page</dt><dd>{project.sections.length} sections · {project.pages.length} key pages</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ---------- sections walkthrough ---------- */}
      <section id="sections" className="section pd-sections">
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow"><Icon name="layers" size={14} /> Page walkthrough</span>
            <h2 className="section-title">Every section, <span className="gradient-text">top to bottom</span></h2>
            <p className="section-sub">Scroll through the home page of {project.name} the way a visitor sees it. The map on the left follows you.</p>
          </Reveal>

          <div className="pd-sec-grid">
            <aside className="pd-sec-side"><PageMap project={project} active={active} onPick={pick} /></aside>
            <div className="pd-sec-list">
              {project.sections.map((s, i) => (
                <motion.article
                  key={s.t}
                  ref={(el) => (refs.current[i] = el)}
                  data-i={i}
                  className={`pd-sec ${i === active ? "on" : ""}`}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <span className="pd-sec-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pd-sec-ico"><Icon name={s.icon} size={20} /></span>
                  <div>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- key pages + features ---------- */}
      <section className="section pd-pages">
        <div className="container pd-two">
          <Reveal>
            <span className="eyebrow"><Icon name="globe" size={14} /> Key pages</span>
            <h2 className="section-title">Open the <span className="gradient-text">real pages</span></h2>
            <p className="section-sub" style={{ textAlign: "left", margin: "0 0 1.6rem" }}>Each link opens the live page in a new tab.</p>
            <div className="pd-links">
              {project.pages.map((p) => (
                <a key={p.u} href={p.u} target="_blank" rel="noopener noreferrer"><span>{p.l}</span><Icon name="arrow" size={15} /></a>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow"><Icon name="bolt" size={14} /> What&apos;s inside</span>
            <h2 className="section-title">Features <span className="gradient-text">at a glance</span></h2>
            <ul className="pd-features">
              {project.features.map((f) => (<li key={f}><Icon name="check" size={15} /> {f}</li>))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- live preview ---------- */}
      <section className="section pd-live">
        <div className="container">
          <Reveal className="center">
            <span className="eyebrow"><Icon name="play" size={14} /> Live preview</span>
            <h2 className="section-title">See it <span className="gradient-text">in action</span></h2>
          </Reveal>
          <div className="pd-live-bar">
            <div className="seg" role="tablist" aria-label="Device">
              {Object.keys(DEVICES).map((d) => (
                <button key={d} className={device === d ? "on" : ""} onClick={() => setDevice(d)}>{d}</button>
              ))}
            </div>
            <a className="btn btn-ghost" href={project.url} target="_blank" rel="noopener noreferrer">Open in new tab <Icon name="arrow" size={15} /></a>
          </div>
          <div className="pd-live-box" ref={boxRef}>
            <div className="pd-live-frame" style={{ width: dw * scale, height: H }}>
              {loadLive ? (
                <iframe
                  key={`${project.slug}-${device}`}
                  title={`${project.name} live preview`}
                  src={project.url}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  style={{ width: dw, height: H / scale, transform: `scale(${scale})`, transformOrigin: "0 0" }}
                />
              ) : (
                <div className="pd-live-cover">
                  <SiteMock m={project.mock} />
                  <button className="btn btn-primary" onClick={() => setLoadLive(true)}><Icon name="play" size={16} /> Load live preview</button>
                </div>
              )}
            </div>
          </div>
          <p className="pd-live-note">Some websites don&apos;t allow being shown inside other pages. If the preview stays blank, use &ldquo;Open in new tab&rdquo;.</p>
        </div>
      </section>

      {/* ---------- prev / next + CTA ---------- */}
      <section className="section pd-next">
        <div className="container">
          <div className="pd-nav">
            <Link href={`/work/${prev.slug}`} className="pd-nav-card"><small>← Previous</small><b>{prev.name}</b><span>{prev.cat}</span></Link>
            <Link href={`/work/${next.slug}`} className="pd-nav-card right"><small>Next →</small><b>{next.name}</b><span>{next.cat}</span></Link>
          </div>
          <div className="pd-cta-panel">
            <h2 className="section-title">Want a site like <span className="gradient-text">{project.name}</span>?</h2>
            <p>Tell us about your business and we&apos;ll reply within 24 hours with ideas and a tailored quote.</p>
            <div className="pd-cta"><Link href="/contact#enquiry" className="btn btn-primary">Start your enquiry <Icon name="arrow" size={16} /></Link><Link href="/work" className="btn btn-ghost">All live sites</Link></div>
          </div>
        </div>
      </section>
    </main>
  );
}
