"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const items = [
  { icon: "shield", t: "You own everything", d: "Code, design files, content and domains are handed over to you — no lock-in." },
  { icon: "check", t: "Clear scope, clear quote", d: "You know what you're getting, when, and for how much before we write a line of code." },
  { icon: "play", t: "Weekly demos", d: "See working software every week, not a slide deck at the end." },
  { icon: "heart", t: "Support after launch", d: "We stay on after go-live with fixes, monitoring and improvements." },
  { icon: "mail", t: "Private by default", d: "NDAs on request, and your data and ideas stay yours." },
  { icon: "clock", t: "Honest timelines", d: "If something is at risk, you hear it from us early — never at the deadline." },
];

function spot(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function PromiseSection() {
  return (
    <section id="promise" className="section promise">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow"><Icon name="star" size={14} /> Our promise</span>
          <h2 className="section-title">Work with us <span className="gradient-text">without the worry</span></h2>
          <p className="section-sub">Six commitments we make to every client.</p>
        </Reveal>
        <Stagger className="promise-grid">
          {items.map((it) => (
            <StaggerItem key={it.t}>
              <div className="promise-card" onMouseMove={spot}>
                <span className="promise-ico"><Icon name={it.icon} size={22} /></span>
                <h3>{it.t}</h3>
                <p>{it.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
