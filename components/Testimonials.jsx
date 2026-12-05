"use client";

import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { Icon } from "./Icons";
import { motion, useReducedMotion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Webscape rebuilt our corporate site and it still feels fresh years later. Enquiries more than doubled in the first quarter — best agency decision we've made.",
    name: "Sarah Kline",
    role: "VP Marketing, NovaBank",
    initials: "SK",
    grad: "linear-gradient(135deg, #7c5cff, #00d4ff)",
  },
  {
    quote:
      "They shipped our client portal in nine weeks — our previous agency estimated six months. The experience looks premium and runs flawlessly.",
    name: "Marcus Osei",
    role: "CTO, OrbitPay",
    initials: "MO",
    grad: "linear-gradient(135deg, #00d4ff, #2ec4b6)",
  },
  {
    quote:
      "Our site loads in under half a second and bookings doubled. Their team thinks like business partners, not just designers. That's rare.",
    name: "Elena Ruiz",
    role: "Founder, Fieldstone",
    initials: "ER",
    grad: "linear-gradient(135deg, #ff5fb0, #ff9f1c)",
  },
];

export default function Testimonials() {
  const reduceMotion = useReducedMotion();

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
            Real feedback from founders and marketing leaders we build websites
            for.
          </p>
        </Reveal>

        <Stagger className="testi-grid" gap={0.15}>
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <motion.figure
                className="card testi-card"
                whileHover={reduceMotion ? undefined : { y: -7, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
              >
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
              </motion.figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
