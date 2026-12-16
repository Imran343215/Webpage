"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

const items = [
  { icon: "globe", to: 5, suffix: "", label: "Live projects", sub: "Real businesses, open to visit" },
  { icon: "layers", to: 3, suffix: "", label: "Industries", sub: "Retail, local business, healthcare" },
  { icon: "clock", to: 24, suffix: "h", label: "Reply time", sub: "A real person answers every enquiry" },
  { icon: "shield", to: 100, suffix: "%", label: "Code ownership", sub: "Everything we build is yours" },
];

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Why people trust us">
      <div className="container">
        <Stagger className="trust-grid">
          {items.map((it) => (
            <StaggerItem key={it.label}>
              <div className="trust-item">
                <span className="trust-ico"><Icon name={it.icon} size={20} /></span>
                <div>
                  <strong><Counter to={it.to} suffix={it.suffix} /></strong>
                  <b>{it.label}</b>
                  <small>{it.sub}</small>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
