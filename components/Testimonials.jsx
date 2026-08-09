"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";

const testimonials = [
  {
    quote:
      "Webscape rebuilt our corporate site and it still feels like science fiction. Demo requests tripled in the first quarter. Best agency decision we've made.",
    name: "Sarah Kline",
    role: "VP Marketing, NovaBank",
    initials: "SK",
    grad: "linear-gradient(135deg, #7c5cff, #00d4ff)",
  },
  {
    quote:
      "They shipped our B2B portal in nine weeks — our previous agency estimated six months. The platform runs flawlessly at 60k users a month.",
    name: "Marcus Osei",
    role: "CTO, OrbitPay",
    initials: "MO",
    grad: "linear-gradient(135deg, #00d4ff, #2ec4b6)",
  },
  {
    quote:
      "Our page loads in under half a second and bookings doubled. Their team thinks like business people, not just designers. That's rare.",
    name: "Elena Ruiz",
    role: "Founder, Fieldstone",
    initials: "ER",
    grad: "linear-gradient(135deg, #ff5fb0, #ff9f1c)",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <Reveal className="center">
          <span className="eyebrow">
            <Icon name="star" size={14} /> Client love
          </span>
          <h2 className="section-title">
            Don't take our word <br className="hide-mobile" />
            <span className="gradient-text">for it</span>
          </h2>
          <p className="section-sub">
            Real words from the founders and marketing teams we build for.
          </p>
        </Reveal>

        <Stagger className="testi-grid" gap={0.15}>
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="card testi-card">
                <div className="testi-quote">
                  <Icon name="quote" size={34} />
                </div>
                <div className="testi-stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" size={15} />
                  ))}
                </div>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="avatar" style={{ background: t.grad }}>
                    {t.initials}
                  </span>
                  <div>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}