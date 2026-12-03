"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_THEME, isTheme } from "@/lib/themes";

const Ctx = createContext({ theme: DEFAULT_THEME, setTheme: () => {}, fx: "full", setFx: () => {} });
export const useTheme = () => useContext(Ctx);

export const STORAGE = { theme: "ws-theme", fx: "ws-fx", cursor: "ws-cursor", grain: "ws-grain" };

export default function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(DEFAULT_THEME);
  const [fx, setFxState] = useState("full");

  // Pick up whatever the pre-paint script in layout.js already applied.
  useEffect(() => {
    const d = document.documentElement.dataset;
    if (d.theme && isTheme(d.theme)) setThemeState(d.theme);
    if (d.fx) setFxState(d.fx);
    const onStorage = (e) => {
      if (e.key === STORAGE.theme && isTheme(e.newValue)) {
        document.documentElement.dataset.theme = e.newValue;
        setThemeState(e.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setTheme = useCallback((id) => {
    if (!isTheme(id)) return;
    document.documentElement.dataset.theme = id;
    try { localStorage.setItem(STORAGE.theme, id); } catch {}
    setThemeState(id);
  }, []);

  const setFx = useCallback((level) => {
    document.documentElement.dataset.fx = level;
    try { localStorage.setItem(STORAGE.fx, level); } catch {}
    setFxState(level);
  }, []);

  return <Ctx.Provider value={{ theme, setTheme, fx, setFx }}>{children}</Ctx.Provider>;
}
