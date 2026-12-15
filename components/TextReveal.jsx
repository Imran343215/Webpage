"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function Word({ word, range, progress, hot }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [10, 0]);
  return (
    <motion.span
      style={{ opacity, y, display: "inline-block" }}
      className={hot ? "gradient-text" : ""}
    >
      {word}&nbsp;
    </motion.span>
  );
}

// Scroll-scrubbed statement: words light up one by one as you scroll.
export default function TextReveal() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const text =
    "We don't just launch websites. We build digital products that sell, earn trust and feel alive — from beauty stores and medical spas to barbershops and grocers, the same craft goes into all of it.";
  const hotWords = new Set(["sell,", "trust", "alive", "AI-powered"]);
  const words = text.split(" ");

  return (
    <section className="statement" ref={ref} aria-label="Our approach">
      <div className="container">
        <span className="eyebrow">How we think</span>
        <p className="statement-text">
          {words.map((w, i) => {
            const start = i / words.length;
            const end = start + 1.6 / words.length;
            return (
              <Word
                key={i}
                word={w}
                hot={hotWords.has(w)}
                progress={scrollYProgress}
                range={[start, Math.min(end, 1)]}
              />
            );
          })}
        </p>
      </div>
    </section>
  );
}
