"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_ANIM, normalizeAnim } from "@/lib/animations";

const Ctx = createContext({ ...DEFAULT_ANIM, setAnim: () => {} });
export const useAnim = () => useContext(Ctx);

export default function AnimationProvider({ children, initial }) {
  const [anim, setAnimState] = useState(() => normalizeAnim(initial));

  const setAnim = useCallback((next) => {
    const n = normalizeAnim(next);
    const d = document.documentElement.dataset;
    d.herofx = n.hero;
    d.anim = n.effects.join(" ");
    setAnimState(n);
  }, []);

  useEffect(() => {
    // Preview links: /?hero=warp&anim=trail,burst  (anim=none turns every effect off)
    const q = new URLSearchParams(location.search);
    if (q.has("hero") || q.has("anim")) {
      const raw = q.get("anim");
      setAnim({
        hero: q.get("hero") || "default",
        effects: raw === null ? undefined : raw === "none" ? [] : raw.split(","),
      });
      return;
    }
    let active = true;
    const refresh = async () => {
      try {
        const r = await fetch("/api/site-settings/animations", { cache: "no-store" });
        if (!r.ok) return;
        const data = await r.json();
        if (active) setAnim(data);
      } catch {}
    };
    const id = window.setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      window.clearInterval(id);
      window.removeEventListener("focus", refresh);
    };
  }, [setAnim]);

  return <Ctx.Provider value={{ ...anim, setAnim }}>{children}</Ctx.Provider>;
}
