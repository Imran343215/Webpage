"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useScroll,
  useReducedMotion,
} from "framer-motion";

export default function PageEffects() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const x = useSpring(rawX, { stiffness: 140, damping: 22, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 140, damping: 22, mass: 0.35 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(0, 212, 255, 0.14), rgba(124, 92, 255, 0.08) 35%, transparent 65%)`;

  useEffect(() => {
    if (reduce) return undefined;
    const fine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(fine);
    if (!fine) return undefined;

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY, reduce]);

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
        aria-hidden
      />
      {enabled && !reduce && (
        <motion.div className="cursor-glow" style={{ background: glow }} aria-hidden />
      )}
    </>
  );
}
