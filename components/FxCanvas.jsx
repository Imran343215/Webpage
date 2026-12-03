"use client";

import { useEffect, useRef } from "react";
import { runFx } from "@/lib/fx";

// Renders the active theme's canvas animation. Remounts when the theme changes.
export default function FxCanvas({ themeId, level = "full", className = "", dprCap = 2 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (level === "off" || !ref.current) return;
    return runFx(ref.current, themeId, { density: level === "lite" ? 0.45 : 1, dprCap });
  }, [themeId, level, dprCap]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
