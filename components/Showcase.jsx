"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import { Icon } from "./Icons";

const sites = [
  {
    id: "hairsncares",
    name: "Hairsncares",
    url: "https://www.hairsncares.com/",
    host: "hairsncares.com",
    cat: "E-commerce · HealthTech · AI",
    tagline: "India's first AI-powered hair loss clinic",
    blurb:
      "A full storefront plus a clinical layer: free AI hair assessment, a virtual dermatologist chat, pharma marketplace, kits, progress tracking and checkout.",
    stats: [
      ["500+", "products"],
      ["2.4L", "hair journeys"],
      ["4.8★", "user rating"],
    ],
    tags: ["Storefront", "AI consultant", "Pharma marketplace", "Checkout"],
  },
  {
    id: "itechnick",
    name: "iTECHNICK LTD",
    url: "https://nick-mu.vercel.app/",
    host: "nick-mu.vercel.app",
    cat: "Booking · Store · Tracking",
    tagline: "Kilburn's trusted repair desk, online",
    blurb:
      "Repair catalogue loaded live from a database, online booking, a phone store, sell-your-phone flow and tracking IDs so customers can follow every repair.",
    stats: [
      ["12,000+", "devices repaired"],
      ["24hr", "avg. turnaround"],
      ["90-day", "warranty"],
    ],
    tags: ["Repair booking", "Phone store", "Order tracking", "Live data"],
  },
];

function HairMock() {
  return (
    <div className="mk mk-hair">
      <div className="mk-nav">
        <b>Hairsncares</b>
        <span />
        <span />
        <span />
        <i>Take Free Hair Test</i>
      </div>
      <div className="mk-hair-body">
        <div>
          <small>AI · Dermatologist-backed</small>
          <h5>
            India&apos;s First <em>AI-Powered</em> Hair Loss Clinic
          </h5>
          <div className="mk-pills">
            <span>500+ brands</span>
            <span>18 pharma</span>
            <span>Dr. Amit online</span>
          </div>
        </div>
        <div className="mk-chat">
          <div className="mk-chat-head">
            <i />
            Dr. Amit · Online
          </div>
          <p>Hi! Tell me your main concern and I&apos;ll recommend the perfect solution.</p>
          <div className="mk-chat-chips">
            <span>Hair fall</span>
            <span>Dandruff</span>
            <span>Growth</span>
          </div>
        </div>
      </div>
      <div className="mk-products">
        {["₹349", "₹279", "₹1,395", "₹269"].map((p, i) => (
          <div key={i} className="mk-product">
            <span className="mk-bottle" style={{ "--h": 150 + i * 40 }} />
            <small>{p}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function NickMock() {
  return (
    <div className="mk mk-nick">
      <div className="mk-nav">
        <b>iTECHNICK</b>
        <span />
        <span />
        <span />
        <i>Book a Repair</i>
      </div>
      <div className="mk-nick-body">
        <small>● Kilburn&apos;s trusted repair desk</small>
        <h5>Your device deserves a second life.</h5>
        <div className="mk-nick-stats">
          <div>
            <strong>12,000+</strong>
            <small>repaired</small>
          </div>
          <div>
            <strong>24hr</strong>
            <small>turnaround</small>
          </div>
          <div>
            <strong>90-day</strong>
            <small>warranty</small>
          </div>
        </div>
      </div>
      <div className="mk-services">
        {["Mobile", "Laptop", "Watch", "Console", "Jewellery"].map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="mk-track">
        <span>Tracking ID</span>
        <i>Track</i>
      </div>
    </div>
  );
}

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
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <article className={`site ${index % 2 ? "site-flip" : ""}`}>
      <Reveal className="site-visual-wrap" y={60}>
        <div
          className="site-visual"
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={reset}
          style={{ perspective: 1200 }}
        >
          <motion.a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${site.name} live`}
            className="browser site-browser"
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          >
            <div className="browser-bar">
              <span className="dot dot-r" />
              <span className="dot dot-y" />
              <span className="dot dot-g" />
              <span className="browser-url">{site.host}</span>
              <span className="live-pill">
                <i /> Live
              </span>
            </div>
            <div className="site-screen">
              {site.id === "hairsncares" ? <HairMock /> : <NickMock />}
            </div>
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
          {site.stats.map(([v, l]) => (
            <div key={l}>
              <strong>{v}</strong>
              <small>{l}</small>
            </div>
          ))}
        </div>
        <ul className="site-tags">
          {site.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Visit live site <Icon name="arrow" size={16} />
        </a>
      </Reveal>
    </article>
  );
}

export default function Showcase() {
  return (
    <section id="work" className="section showcase">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow">
            <Icon name="layers" size={14} /> Our work
          </span>
          <h2 className="section-title">
              Selected <span className="gradient-text">case studies</span>
          </h2>
          <p className="section-sub">
              Explore the strategy, design and engineering behind work built for real businesses.
              Hover to tilt a preview or open the live site.
          </p>
        </Reveal>

        <div className="sites">
          {sites.map((s, i) => (
            <SiteCard key={s.id} site={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
