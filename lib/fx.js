// Canvas animation engine — one distinct, mouse-reactive effect per theme.
// Colours are read from the element's CSS variables, so every effect follows
// whichever theme is active (or scoped via data-theme on an ancestor).

const toRGB = (s) => (s || "0 0 0").trim().split(/\s+/).map(Number);
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const TAU = Math.PI * 2;
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function readPalette(el) {
  const cs = getComputedStyle(el);
  const g = (n) => toRGB(cs.getPropertyValue(n));
  return { a1: g("--a1"), a2: g("--a2"), a3: g("--a3"), bg: g("--bg-rgb"), ink: g("--ink") };
}

/* ------------------------------------------------------------------ */
/* Shared runner: DPR scaling, resize, pointer, visibility, reduced-motion */
/* ------------------------------------------------------------------ */
function run(canvas, make, { density = 1, dprCap = 2 } = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const s = {
    ctx,
    w: 1,
    h: 1,
    density,
    pal: readPalette(canvas),
    mouse: { x: -9999, y: -9999, nx: 0.5, ny: 0.5 },
  };
  let api = null;
  let raf = 0;
  let last = performance.now();
  let t = 0;
  let visible = true;
  let dead = false;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    s.w = Math.max(1, r.width);
    s.h = Math.max(1, r.height);
    canvas.width = Math.round(s.w * dpr);
    canvas.height = Math.round(s.h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    s.pal = readPalette(canvas);
    api && api.resize && api.resize();
  };

  api = make(s);
  resize();

  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    s.mouse.x = e.clientX - r.left;
    s.mouse.y = e.clientY - r.top;
    s.mouse.nx = s.mouse.x / r.width;
    s.mouse.ny = s.mouse.y / r.height;
  };
  const onLeave = () => {
    s.mouse.x = s.mouse.y = -9999;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
  });
  io.observe(canvas);

  const loop = (now) => {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    if (!visible || document.hidden) {
      last = now;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    api.frame(t, dt);
  };

  if (reduced) {
    for (let i = 0; i < 90; i++) {
      t += 0.016;
      api.frame(t, 0.016);
    }
  } else {
    raf = requestAnimationFrame(loop);
  }

  return () => {
    dead = true;
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", onLeave);
    ro.disconnect();
    io.disconnect();
  };
}

/* ------------------------------------------------------------------ */
/* 1 · NEXUS — interactive constellation with travelling signal pulses  */
/* ------------------------------------------------------------------ */
function nexus(s) {
  let nodes = [];
  const pulses = [];
  const LINK = 130;
  const REACH = 190;
  return {
    resize() {
      const n = Math.round(Math.min(160, (s.w * s.h) / 9000) * s.density);
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * s.w,
        y: Math.random() * s.h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 1 + Math.random() * 1.8,
        c: Math.random(),
      }));
    },
    frame(t, dt) {
      const { ctx, w, h, pal, mouse } = s;
      ctx.clearRect(0, 0, w, h);
      for (const p of nodes) {
        p.x += p.vx * dt * 60;
        p.y += p.vy * dt * 60;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const d = Math.hypot(dx, dy);
        if (d < REACH && d > 1) {
          p.x += (dx / d) * 0.7;
          p.y += (dy / d) * 0.7;
        }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = rgba(mix(pal.a1, pal.a2, (a.c + b.c) / 2), (1 - d / LINK) * 0.5);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < REACH) {
          ctx.strokeStyle = rgba(pal.a3, (1 - dm / REACH) * 0.75);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      for (const p of nodes) {
        ctx.fillStyle = rgba(mix(pal.a1, pal.a2, p.c), 0.95);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fill();
      }
      if (Math.random() < 0.07 && nodes.length > 2) {
        const a = nodes[(Math.random() * nodes.length) | 0];
        let best = null;
        let bd = LINK;
        for (const b of nodes) {
          if (b === a) continue;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < bd) {
            bd = d;
            best = b;
          }
        }
        if (best) pulses.push({ a, b: best, t: 0 });
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const q = pulses[i];
        q.t += dt * 1.8;
        if (q.t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const x = q.a.x + (q.b.x - q.a.x) * q.t;
        const y = q.a.y + (q.b.y - q.a.y) * q.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 14);
        g.addColorStop(0, rgba(pal.a2, 1));
        g.addColorStop(1, rgba(pal.a2, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 14, 0, TAU);
        ctx.fill();
      }
    },
  };
}

/* ------------------------------------------------------------------ */
/* 2 · TERMINAL — code rain; the cursor lights up nearby columns        */
/* ------------------------------------------------------------------ */
function terminal(s) {
  const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノ01{}<>/=;$#ﾊﾋﾌﾍﾎ";
  const fs = 16;
  let cols = [];
  return {
    resize() {
      const n = Math.ceil(s.w / fs);
      cols = Array.from({ length: n }, () => ({
        y: Math.random() * -(s.h / fs),
        sp: 0.22 + Math.random() * 0.65,
        last: -1,
      }));
    },
    frame(t, dt) {
      const { ctx, w, h, pal, mouse } = s;
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.09)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.font = `${fs}px ui-monospace, monospace`;
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        c.y += c.sp * dt * 34;
        const cy = Math.floor(c.y);
        if (cy === c.last) continue;
        c.last = cy;
        const x = i * fs;
        const y = cy * fs;
        const near = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 170);
        const ch = chars[(Math.random() * chars.length) | 0];
        ctx.fillStyle = near > 0.05 ? rgba(mix(pal.a1, pal.a2, near), 1) : rgba(mix(pal.a1, [255, 255, 255], 0.55), 0.95);
        ctx.shadowColor = rgba(pal.a1, 0.9);
        ctx.shadowBlur = near > 0.05 ? 14 : 6;
        ctx.fillText(ch, x, y);
        ctx.shadowBlur = 0;
        // dim the glyph that just trailed behind the head
        ctx.fillStyle = rgba(pal.a1, 0.55);
        ctx.fillText(chars[(Math.random() * chars.length) | 0], x, y - fs);
        if (y > h && Math.random() > 0.97) {
          c.y = Math.random() * -18;
          c.sp = 0.22 + Math.random() * 0.65;
        }
      }
    },
  };
}

/* ------------------------------------------------------------------ */
/* 3 · AURORA — layered additive ribbons + twinkling stars              */
/* ------------------------------------------------------------------ */
function aurora(s) {
  const ribbons = [
    { y: 0.36, amp: 70, f: 0.0022, sp: 0.35, ph: 0, c: "a1" },
    { y: 0.44, amp: 95, f: 0.0016, sp: 0.25, ph: 2, c: "a2" },
    { y: 0.52, amp: 60, f: 0.003, sp: 0.45, ph: 4, c: "a3" },
    { y: 0.4, amp: 80, f: 0.0019, sp: -0.3, ph: 1, c: "a2" },
    { y: 0.48, amp: 55, f: 0.0027, sp: -0.5, ph: 3, c: "a1" },
  ];
  let stars = [];
  return {
    resize() {
      stars = Array.from({ length: Math.round(90 * s.density) }, () => ({
        x: Math.random() * s.w,
        y: Math.random() * s.h * 0.7,
        r: Math.random() * 1.3 + 0.2,
        p: Math.random() * TAU,
      }));
    },
    frame(t) {
      const { ctx, w, h, pal, mouse } = s;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      for (const st of stars) {
        ctx.fillStyle = `rgba(255,255,255,${0.25 + 0.55 * Math.abs(Math.sin(t * 0.8 + st.p))})`;
        ctx.fillRect(st.x, st.y, st.r, st.r);
      }
      ctx.globalCompositeOperation = "lighter";
      const mx = mouse.nx - 0.5;
      for (const r of ribbons) {
        const base = r.y * h + (mouse.ny - 0.5) * -30;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w + 8; x += 8) {
          const y =
            base +
            Math.sin(x * r.f + t * r.sp + r.ph) * r.amp +
            Math.sin(x * r.f * 2.3 - t * r.sp * 1.3) * r.amp * 0.4 +
            mx * 60 * Math.sin(x * 0.002 + t * 0.2);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        const g = ctx.createLinearGradient(0, base - r.amp, 0, base + r.amp * 3.2);
        g.addColorStop(0, rgba(pal[r.c], 0));
        g.addColorStop(0.28, rgba(pal[r.c], 0.34));
        g.addColorStop(1, rgba(pal[r.c], 0));
        ctx.fillStyle = g;
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

/* ------------------------------------------------------------------ */
/* 4 · SOLAR — Perlin flow-field; particles ride the noise, cursor repels */
/* ------------------------------------------------------------------ */
function makeNoise() {
  const perm = [...Array(256).keys()].sort(() => Math.random() - 0.5);
  const p = new Uint8Array(512);
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const grad = (h, x, y) => ((h & 1 ? -x : x) + (h & 2 ? -y : y));
  return (x, y) => {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    const u = fade(x);
    const v = fade(y);
    const a = p[X] + Y;
    const b = p[X + 1] + Y;
    return lerp(
      lerp(grad(p[a], x, y), grad(p[b], x - 1, y), u),
      lerp(grad(p[a + 1], x, y - 1), grad(p[b + 1], x - 1, y - 1), u),
      v
    );
  };
}

function solar(s) {
  const noise = makeNoise();
  let ps = [];
  const spawn = (p) => {
    p.x = Math.random() * s.w;
    p.y = Math.random() * s.h;
    p.life = 80 + Math.random() * 220;
    return p;
  };
  return {
    resize() {
      const n = Math.round(Math.min(1500, (s.w * s.h) / 650) * s.density);
      ps = Array.from({ length: n }, () => spawn({}));
    },
    frame(t) {
      const { ctx, w, h, pal, mouse } = s;
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.07)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1.15;
      for (const p of ps) {
        const ang = noise(p.x * 0.0028, p.y * 0.0028 + t * 0.06) * Math.PI * 3;
        let vx = Math.cos(ang) * 1.5;
        let vy = Math.sin(ang) * 1.5;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 150 && d > 0.1) {
          const f = (1 - d / 150) * 4;
          vx += (dx / d) * f;
          vy += (dy / d) * f;
        }
        const nx = p.x + vx;
        const ny = p.y + vy;
        const k = (ang / (Math.PI * 3) + 1) / 2;
        const col = k < 0.5 ? mix(pal.a1, pal.a2, k * 2) : mix(pal.a2, pal.a3, (k - 0.5) * 2);
        ctx.strokeStyle = rgba(col, 0.5);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        p.x = nx;
        p.y = ny;
        p.life--;
        if (p.life <= 0 || nx < -10 || nx > w + 10 || ny < -10 || ny > h + 10) spawn(p);
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

/* ------------------------------------------------------------------ */
/* 5 · IVORY — kinetic geometry with mouse physics                      */
/* ------------------------------------------------------------------ */
function ivory(s) {
  let shapes = [];
  return {
    resize() {
      const n = Math.round(Math.min(26, (s.w * s.h) / 38000) * s.density) || 8;
      shapes = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * s.w,
        y: Math.random() * s.h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: 16 + Math.random() * 46,
        rot: Math.random() * TAU,
        vr: (Math.random() - 0.5) * 0.02,
        type: i % 6,
        col: i % 3,
        ph: Math.random() * TAU,
      }));
    },
    frame(t) {
      const { ctx, w, h, pal, mouse } = s;
      ctx.clearRect(0, 0, w, h);
      const cols = [pal.a1, pal.a2, pal.a3];
      for (const o of shapes) {
        const dx = o.x - mouse.x;
        const dy = o.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < o.r + 170 && d > 0.1) {
          const f = (1 - d / (o.r + 170)) * 0.55;
          o.vx += (dx / d) * f;
          o.vy += (dy / d) * f;
        }
        o.vx *= 0.985;
        o.vy *= 0.985;
        // keep a gentle perpetual drift
        o.vx += Math.cos(t * 0.3 + o.ph) * 0.004;
        o.vy += Math.sin(t * 0.37 + o.ph) * 0.004;
        o.x += o.vx;
        o.y += o.vy;
        o.rot += o.vr + o.vx * 0.004;
        if (o.x < -o.r) o.x = w + o.r;
        if (o.x > w + o.r) o.x = -o.r;
        if (o.y < -o.r) o.y = h + o.r;
        if (o.y > h + o.r) o.y = -o.r;

        const sc = 1 + 0.07 * Math.sin(t * 1.4 + o.ph);
        ctx.save();
        ctx.translate(o.x, o.y);
        ctx.rotate(o.rot);
        ctx.scale(sc, sc);
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = rgba(pal.ink, 0.9);
        ctx.fillStyle = rgba(cols[o.col], 0.88);
        const r = o.r;
        ctx.beginPath();
        switch (o.type) {
          case 0:
            ctx.arc(0, 0, r, 0, TAU);
            ctx.fill();
            ctx.stroke();
            break;
          case 1:
            ctx.lineWidth = 8;
            ctx.strokeStyle = rgba(cols[o.col], 0.9);
            ctx.arc(0, 0, r, 0, TAU);
            ctx.stroke();
            break;
          case 2:
            ctx.rect(-r * 0.8, -r * 0.8, r * 1.6, r * 1.6);
            ctx.fill();
            ctx.stroke();
            break;
          case 3:
            ctx.moveTo(0, -r);
            ctx.lineTo(r * 0.95, r * 0.7);
            ctx.lineTo(-r * 0.95, r * 0.7);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
          case 4:
            ctx.lineWidth = 9;
            ctx.strokeStyle = rgba(pal.ink, 0.9);
            ctx.moveTo(-r, 0);
            ctx.lineTo(r, 0);
            ctx.moveTo(0, -r);
            ctx.lineTo(0, r);
            ctx.stroke();
            break;
          default:
            ctx.arc(0, 0, r, Math.PI, TAU);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }
        ctx.restore();
      }
    },
  };
}

/* ------------------------------------------------------------------ */
/* 6 · SYNTH — striped sun, mountains and an endless neon perspective grid */
/* ------------------------------------------------------------------ */
function synth(s) {
  let stars = [];
  return {
    resize() {
      stars = Array.from({ length: Math.round(80 * s.density) }, () => ({
        x: Math.random() * s.w,
        y: Math.random() * s.h * 0.5,
        r: Math.random() * 1.4 + 0.2,
        p: Math.random() * TAU,
      }));
    },
    frame(t) {
      const { ctx, w, h, pal, mouse } = s;
      ctx.clearRect(0, 0, w, h);
      const hor = h * 0.58;
      const vpx = w / 2 + (mouse.nx - 0.5) * -90;

      // sky glow
      let g = ctx.createLinearGradient(0, 0, 0, hor);
      g.addColorStop(0, rgba(pal.a1, 0));
      g.addColorStop(1, rgba(pal.a1, 0.22));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, hor);

      for (const st of stars) {
        ctx.fillStyle = `rgba(255,255,255,${0.2 + 0.6 * Math.abs(Math.sin(t + st.p))})`;
        ctx.fillRect(st.x, st.y, st.r, st.r);
      }

      // striped sun
      const R = Math.min(w, h) * 0.22;
      const cx = vpx;
      const cy = hor - R * 0.55;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.clip();
      g = ctx.createLinearGradient(0, cy - R, 0, cy + R);
      g.addColorStop(0, rgba(pal.a3, 1));
      g.addColorStop(1, rgba(pal.a1, 1));
      ctx.fillStyle = g;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      ctx.globalCompositeOperation = "destination-out";
      for (let k = 0; k < 9; k++) {
        const yy = cy + R * 0.05 + k * R * 0.13 + ((t * 8) % (R * 0.13));
        ctx.fillRect(cx - R, yy, R * 2, 1.5 + k * 1.5);
      }
      ctx.restore();

      // mountains (both sides, parallax with the cursor)
      for (let layer = 0; layer < 2; layer++) {
        ctx.beginPath();
        ctx.moveTo(0, hor);
        for (let x = 0; x <= w; x += 12) {
          const e = smooth(0.18, 0.75, Math.abs(x - vpx) / (w / 2));
          const m =
            (Math.abs(Math.sin(x * 0.011 + layer * 2.1)) * 0.7 + Math.abs(Math.sin(x * 0.027 + layer)) * 0.5) *
            h * (0.2 - layer * 0.06) * e;
          ctx.lineTo(x, hor - m);
        }
        ctx.lineTo(w, hor);
        ctx.closePath();
        ctx.fillStyle = rgba(pal.bg, layer ? 0.9 : 0.75);
        ctx.fill();
        ctx.strokeStyle = rgba(layer ? pal.a2 : pal.a1, 0.75);
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // ground
      g = ctx.createLinearGradient(0, hor, 0, h);
      g.addColorStop(0, rgba(pal.bg, 0.95));
      g.addColorStop(1, rgba(pal.a1, 0.16));
      ctx.fillStyle = g;
      ctx.fillRect(0, hor, w, h - hor);

      // grid: vertical rays + scrolling horizontals
      ctx.shadowColor = rgba(pal.a2, 0.9);
      ctx.shadowBlur = 8;
      ctx.strokeStyle = rgba(pal.a2, 0.55);
      ctx.lineWidth = 1;
      for (let i = -24; i <= 24; i++) {
        ctx.beginPath();
        ctx.moveTo(vpx, hor);
        ctx.lineTo(vpx + i * (w / 7), h);
        ctx.stroke();
      }
      const N = 18;
      const f = (t * 0.45) % 1;
      for (let k = 0; k < N; k++) {
        const u = (k + f) / N;
        const y = hor + (h - hor) * u * u;
        ctx.strokeStyle = rgba(mix(pal.a1, pal.a2, u), 0.25 + 0.6 * u);
        ctx.lineWidth = 0.6 + u * 1.6;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    },
  };
}

/* 7 · KNOT — rotating 3D wireframe torus knot (mouse steers it) */
function knot(s) {
  const P = 2, Q = 3, N = 170, K = 9;
  let rx = 0, ry = 0;
  const C = (u) => {
    const r = 2 + Math.cos(Q * u);
    return [r * Math.cos(P * u), r * Math.sin(P * u), -Math.sin(Q * u)];
  };
  const norm = (v) => {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  return {
    frame(t) {
      const { ctx, w, h, pal, mouse } = s;
      ctx.clearRect(0, 0, w, h);
      const active = mouse.x > -1000;
      const tx = active ? (mouse.ny - 0.5) * 1.1 : 0;
      const ty = active ? (mouse.nx - 0.5) * 1.5 : 0;
      rx += (t * 0.22 + tx - rx) * 0.06;
      ry += (t * 0.33 + ty - ry) * 0.06;
      const wide = w > 820;
      const cx = wide ? w * 0.72 : w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * (wide ? 0.15 : 0.1);
      const fov = 7;
      const sxr = Math.sin(rx), cxr = Math.cos(rx), syr = Math.sin(ry), cyr = Math.cos(ry);
      const curves = Array.from({ length: K }, () => []);
      for (let i = 0; i <= N; i++) {
        const u = (i / N) * TAU;
        const c = C(u);
        const c2 = C(u + 0.001);
        const T = norm([c2[0] - c[0], c2[1] - c[1], c2[2] - c[2]]);
        const Nn = norm(cross(T, [0.31, 0.17, 1]));
        const B = cross(T, Nn);
        for (let k = 0; k < K; k++) {
          const phi = (k / K) * TAU;
          const rr = 0.44;
          const px = c[0] + rr * (Math.cos(phi) * Nn[0] + Math.sin(phi) * B[0]);
          const py = c[1] + rr * (Math.cos(phi) * Nn[1] + Math.sin(phi) * B[1]);
          const pz = c[2] + rr * (Math.cos(phi) * Nn[2] + Math.sin(phi) * B[2]);
          const y1 = py * cxr - pz * sxr;
          const z1 = py * sxr + pz * cxr;
          const x2 = px * cyr + z1 * syr;
          const z2 = -px * syr + z1 * cyr;
          const sc = fov / (fov + z2);
          curves[k].push([cx + x2 * R * sc, cy + y1 * R * sc, sc]);
        }
      }
      ctx.globalCompositeOperation = "lighter";
      for (let k = 0; k < K; k++) {
        const pts = curves[k];
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1], b = pts[i];
          const t01 = i / N;
          const col = t01 < 0.5 ? mix(pal.a1, pal.a2, t01 * 2) : mix(pal.a2, pal.a3, (t01 - 0.5) * 2);
          const depth = Math.min(1, Math.max(0, (b[2] - 0.7) / 0.7));
          ctx.strokeStyle = rgba(col, 0.1 + depth * 0.6);
          ctx.lineWidth = 0.5 + depth * 1.3;
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        }
      }
      ctx.lineWidth = 0.8;
      for (let i = 0; i <= N; i += 9) {
        ctx.beginPath();
        for (let k = 0; k <= K; k++) {
          const p = curves[k % K][i];
          k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
        }
        ctx.strokeStyle = rgba(pal.a2, 0.14);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

/* 8 · WARP — hyperspace starfield; scrolling punches the throttle */
function warp(s) {
  let stars = [];
  let lastY = 0;
  let boost = 0;
  const spawn = (o, initial) => {
    o.x = (Math.random() - 0.5) * 2;
    o.y = (Math.random() - 0.5) * 2;
    o.z = initial ? Math.random() : 1;
    o.pz = o.z;
    o.c = Math.random();
    return o;
  };
  return {
    resize() {
      const n = Math.round(Math.min(720, (s.w * s.h) / 2000) * s.density);
      stars = Array.from({ length: n }, () => spawn({}, true));
      lastY = typeof window !== "undefined" ? window.scrollY : 0;
    },
    frame(t, dt) {
      const { ctx, w, h, pal, mouse } = s;
      ctx.clearRect(0, 0, w, h);
      const sy = window.scrollY;
      boost += (Math.min(6, Math.abs(sy - lastY) * 0.05) - boost) * 0.12;
      lastY = sy;
      const speed = 0.28 + boost * 0.35;
      const active = mouse.x > -1000;
      const vx = w / 2 + (active ? (mouse.nx - 0.5) * -120 : 0);
      const vy = h / 2 + (active ? (mouse.ny - 0.5) * -80 : 0);
      const k = Math.max(w, h) * 0.5;
      ctx.globalCompositeOperation = "lighter";
      for (const o of stars) {
        o.pz = o.z;
        o.z -= speed * dt;
        if (o.z <= 0.02) {
          spawn(o, false);
          continue;
        }
        const x = vx + (o.x / o.z) * k * 0.22;
        const y = vy + (o.y / o.z) * k * 0.22;
        const px = vx + (o.x / o.pz) * k * 0.22;
        const py = vy + (o.y / o.pz) * k * 0.22;
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) {
          spawn(o, false);
          continue;
        }
        const near = 1 - o.z;
        ctx.strokeStyle = rgba(mix(mix(pal.a1, pal.a2, o.c), [255, 255, 255], near * 0.6), Math.min(1, near * 1.2));
        ctx.lineWidth = 0.4 + near * 2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

/* 9 · HELIX — glowing double helix with rungs and drifting particles */
function helix(s) {
  const N = 46;
  let dust = [];
  return {
    resize() {
      dust = Array.from({ length: Math.round(34 * s.density) }, () => ({
        x: Math.random() * s.w,
        y: Math.random() * s.h,
        v: 0.1 + Math.random() * 0.4,
        r: Math.random() * 1.6 + 0.4,
      }));
    },
    frame(t, dt) {
      const { ctx, w, h, pal, mouse } = s;
      ctx.clearRect(0, 0, w, h);
      const wide = w > 820;
      const cx = wide ? w * 0.74 : w * 0.5;
      const cy = h * 0.5;
      const H = h * 0.86;
      const R = Math.min(w, h) * (wide ? 0.13 : 0.1);
      const tilt = -0.32;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      const spin = t * 0.85 + (mouse.x > -1000 ? (mouse.nx - 0.5) * 2.2 : 0);
      const f = 900;
      for (const d of dust) {
        d.y -= d.v * dt * 60;
        if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; }
        ctx.fillStyle = rgba(pal.a2, 0.25);
        ctx.fillRect(d.x, d.y, d.r, d.r);
      }
      const A = [], B = [];
      for (let i = 0; i < N; i++) {
        const y = (i / (N - 1) - 0.5) * H;
        const ang = i * 0.4 + spin;
        for (let strand = 0; strand < 2; strand++) {
          const a = ang + strand * Math.PI;
          const x = Math.cos(a) * R;
          const z = Math.sin(a) * R;
          const sc = f / (f + z);
          const X = x * sc, Y = y * sc;
          (strand ? B : A).push({ x: cx + X * ct - Y * st, y: cy + X * st + Y * ct, sc, z });
        }
      }
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1;
      for (let i = 0; i < N; i += 2) {
        ctx.strokeStyle = rgba(pal.a3, 0.22);
        ctx.beginPath();
        ctx.moveTo(A[i].x, A[i].y);
        ctx.lineTo(B[i].x, B[i].y);
        ctx.stroke();
      }
      for (const [strand, col] of [[A, pal.a1], [B, pal.a2]]) {
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = rgba(col, 0.5);
        ctx.beginPath();
        strand.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.stroke();
        for (const p of strand) {
          const r = 2 + 4 * (p.sc - 0.8);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
          g.addColorStop(0, rgba(mix(col, [255, 255, 255], 0.5), 0.95));
          g.addColorStop(1, rgba(col, 0));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 3, 0, TAU);
          ctx.fill();
        }
      }
      ctx.globalCompositeOperation = "source-over";
    },
  };
}

export const FX = {
  knot,
  warp,
  helix,
  nexus,
  terminal,
  aurora,
  solar,
  ivory,
  synth,
  obsidian: solar,
  glacier: aurora,
  verdant: nexus,
  coral: ivory,
  cobalt: synth,
};

export function runFx(canvas, themeId, opts) {
  const make = FX[themeId] || FX.nexus;
  return run(canvas, make, opts);
}
