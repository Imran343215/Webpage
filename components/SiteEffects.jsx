"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useAnim } from "./AnimationProvider";

const TAU = Math.PI * 2;
const rgb = (s) => (s || "0 0 0").trim().split(/\s+/).map(Number);
const pal = () => {
  const cs = getComputedStyle(document.documentElement);
  return { a1: rgb(cs.getPropertyValue("--a1")), a2: rgb(cs.getPropertyValue("--a2")), a3: rgb(cs.getPropertyValue("--a3")) };
};
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const fine = () => window.matchMedia("(pointer: fine)").matches;
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function overlayCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  fit();
  window.addEventListener("resize", fit);
  return { ctx, off: () => window.removeEventListener("resize", fit) };
}

/* 1 · Comet cursor trail */
function CometTrail() {
  const ref = useRef(null);
  useEffect(() => {
    if (!fine() || calm()) return;
    const { ctx, off } = overlayCanvas(ref.current);
    const colors = pal();
    let pts = [];
    let raf = 0;
    const onMove = (e) => {
      pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (pts.length > 40) pts.shift();
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const draw = (now) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      pts = pts.filter((p) => now - p.t < 520);
      if (pts.length > 1) {
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (let i = 1; i < pts.length; i++) {
          const life = 1 - (now - pts[i].t) / 520;
          const k = i / pts.length;
          ctx.strokeStyle = rgba(k > 0.5 ? colors.a2 : colors.a1, Math.max(0, life) * 0.9);
          ctx.lineWidth = 1 + k * 7 * life;
          ctx.beginPath();
          ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
          ctx.lineTo(pts[i].x, pts[i].y);
          ctx.stroke();
        }
        const h = pts[pts.length - 1];
        const g = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, 22);
        g.addColorStop(0, rgba(colors.a3, 0.9));
        g.addColorStop(1, rgba(colors.a3, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 22, 0, TAU);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      off();
    };
  }, []);
  return <canvas ref={ref} className="fx-overlay" aria-hidden="true" />;
}

/* 2 · Liquid cursor */
function LiquidCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (!fine() || calm()) return;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, sc = 1, tsc = 1, raf = 0, shown = false;
    const hot = "a, button, [role='button'], input, textarea, select, label, .chip, .svc, summary";
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      tsc = e.target.closest?.(hot) ? 2.1 : 1;
      if (!shown) {
        shown = true;
        dot.current.style.opacity = ring.current.style.opacity = 1;
        rx = x; ry = y;
      }
    };
    const onLeave = () => { shown = false; dot.current.style.opacity = ring.current.style.opacity = 0; };
    const loop = () => {
      const vx = x - rx, vy = y - ry;
      rx += vx * 0.16;
      ry += vy * 0.16;
      sc += (tsc - sc) * 0.18;
      const speed = Math.min(0.55, Math.hypot(vx, vy) / 90);
      const ang = Math.atan2(vy, vx);
      dot.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) rotate(${ang}rad) scale(${sc * (1 + speed)}, ${sc * (1 - speed * 0.5)})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <>
      <i ref={ring} className="lc-ring" aria-hidden="true" />
      <i ref={dot} className="lc-dot" aria-hidden="true" />
    </>
  );
}

/* 3 · Click burst */
function ClickBurst() {
  const ref = useRef(null);
  useEffect(() => {
    if (calm()) return;
    const { ctx, off } = overlayCanvas(ref.current);
    const colors = pal();
    let parts = [], rings = [], raf = 0, last = 0;
    const onDown = (e) => {
      if (e.button !== 0) return;
      const cols = [colors.a1, colors.a2, colors.a3];
      for (let i = 0; i < 30; i++) {
        const a = Math.random() * TAU, v = 2 + Math.random() * 6;
        parts.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, life: 1, r: 1.5 + Math.random() * 3, c: cols[i % 3] });
      }
      rings.push({ x: e.clientX, y: e.clientY, r: 4, life: 1 });
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    const loop = (now) => {
      const dt = Math.min(2, (now - last) / 16.7);
      last = now;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = "lighter";
      for (const q of rings) {
        q.r += 5 * dt; q.life -= 0.035 * dt;
        ctx.strokeStyle = rgba(colors.a2, Math.max(0, q.life) * 0.8);
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, TAU); ctx.stroke();
      }
      for (const p of parts) {
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.16 * dt; p.vx *= 0.985; p.life -= 0.022 * dt;
        ctx.fillStyle = rgba(p.c, Math.max(0, p.life));
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * Math.max(0.2, p.life), 0, TAU); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      parts = parts.filter((p) => p.life > 0);
      rings = rings.filter((q) => q.life > 0);
      raf = parts.length || rings.length ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("pointerdown", onDown); cancelAnimationFrame(raf); off(); };
  }, []);
  return <canvas ref={ref} className="fx-overlay" aria-hidden="true" />;
}

/* 4 · Text decode */
function TextDecode({ path }) {
  useEffect(() => {
    if (calm()) return;
    const glyphs = "!<>-_\\/[]{}—=+*^?#ABCDEFGHJKMNPQRSTUVWXYZ0123456789";
    const timers = new Set();
    let io;
    const run = (el) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) if (walker.currentNode.data.trim()) nodes.push({ n: walker.currentNode, o: walker.currentNode.data });
      const total = nodes.reduce((a, b) => a + b.o.length, 0);
      const start = performance.now();
      const dur = 900 + Math.min(700, total * 14);
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        let seen = 0;
        for (const { n, o } of nodes) {
          let out = "";
          for (let i = 0; i < o.length; i++) {
            const ch = o[i];
            const idx = seen + i;
            out += ch === " " || ch === "\u00a0" || idx < p * total * 1.15 ? ch : glyphs[(Math.random() * glyphs.length) | 0];
          }
          n.data = out;
          seen += o.length;
        }
        if (p < 1) timers.add(requestAnimationFrame(tick));
        else nodes.forEach(({ n, o }) => (n.data = o));
      };
      timers.add(requestAnimationFrame(tick));
    };
    const t = setTimeout(() => {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { io.unobserve(e.target); run(e.target); }
        });
      }, { threshold: 0.6 });
      document.querySelectorAll("h2.section-title").forEach((el) => io.observe(el));
    }, 500);
    return () => { clearTimeout(t); io?.disconnect(); timers.forEach(cancelAnimationFrame); };
  }, [path]);
  return null;
}

/* 5 · Elastic scroll */
function ElasticScroll() {
  useEffect(() => {
    if (calm()) return;
    let last = scrollY, v = 0, raf = 0;
    const loop = () => {
      const d = scrollY - last;
      last = scrollY;
      v += (d - v) * 0.14;
      const sk = Math.max(-2.4, Math.min(2.4, v * 0.07));
      document.documentElement.style.setProperty("--sk", sk.toFixed(3));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); document.documentElement.style.removeProperty("--sk"); };
  }, []);
  return null;
}

/* 6 · 3D glare tilt */
const TILT = ".promise-card,.trust-item,.plan,.wk-card,.check-card,.pd-stat,.next-card,.info-card,.site-stats>div";
function GlareTilt() {
  useEffect(() => {
    if (!fine() || calm()) return;
    let cur = null;
    const reset = (el) => {
      if (!el) return;
      el.style.transform = "";
      el.style.setProperty("--go", 0);
    };
    const glare = (el) => {
      if (el.querySelector(":scope > .tilt-glare")) return;
      const g = document.createElement("i");
      g.className = "tilt-glare";
      el.appendChild(g);
    };
    const onMove = (e) => {
      const el = e.target.closest?.(TILT);
      if (el !== cur) { reset(cur); cur = el; }
      if (!el) return;
      glare(el);
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 10).toFixed(2)}deg) rotateY(${((px - 0.5) * 12).toFixed(2)}deg) scale(1.02)`;
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
      el.style.setProperty("--go", 1);
    };
    const onLeave = () => { reset(cur); cur = null; };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      reset(cur);
    };
  }, []);
  return null;
}

/* 7 · Cinematic intro */
function Intro() {
  const [show, setShow] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    const embed = new URLSearchParams(location.search).has("embed");
    let seen = false;
    try { seen = sessionStorage.getItem("ws-intro") === "1"; } catch {}
    const d = document.documentElement;
    if ((seen && !embed) || calm()) { d.classList.remove("intro-pending"); return; }
    setShow(true);
    d.classList.remove("intro-pending");
    let raf, start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1700);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => { setShow(false); try { sessionStorage.setItem("ws-intro", "1"); } catch {} }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const word = "WEBSCAPE";
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="intro" exit={{ pointerEvents: "none" }} transition={{ duration: 1 }}>
          <motion.i className="intro-half top" exit={{ y: "-101%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} />
          <motion.i className="intro-half bottom" exit={{ y: "101%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} />
          <motion.div className="intro-center" exit={{ opacity: 0, scale: 1.15 }} transition={{ duration: 0.4 }}>
            <div className="intro-word" aria-label="Webscape">
              {word.split("").map((c, i) => (
                <motion.span key={i} initial={{ y: "110%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>{c}</motion.span>
              ))}
            </div>
            <div className="intro-bar"><i style={{ width: `${n}%` }} /></div>
            <small>{String(n).padStart(3, "0")}</small>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function SiteEffects() {
  const { effects } = useAnim();
  const path = usePathname();
  if (path?.startsWith("/admin")) return null;
  const on = (id) => effects.includes(id);
  return (
    <>
      {on("trail") && <CometTrail />}
      {on("blob") && <LiquidCursor />}
      {on("burst") && <ClickBurst />}
      {on("decode") && <TextDecode path={path} />}
      {on("skew") && <ElasticScroll />}
      {on("tilt") && <GlareTilt />}
      {on("intro") && <Intro />}
    </>
  );
}
