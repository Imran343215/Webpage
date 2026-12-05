"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_THEME, isTheme } from "@/lib/themes";

const Ctx = createContext({
  theme: DEFAULT_THEME,
  setTheme: () => {},
  fx: "full",
  setFx: () => {},
  themeError: false,
});
export const useTheme = () => useContext(Ctx);

export const STORAGE = { theme: "ws-theme", fx: "ws-fx", cursor: "ws-cursor", grain: "ws-grain" };

export default function ThemeProvider({ children, initialTheme, initialThemeError = false }) {
  const startingTheme = isTheme(initialTheme) ? initialTheme : DEFAULT_THEME;
  const [theme, setThemeState] = useState(startingTheme);
  const [fx, setFxState] = useState("full");
  const [themeError, setThemeError] = useState(initialThemeError);

  useEffect(() => {
    const d = document.documentElement.dataset;
    if (d.fx) setFxState(d.fx);

    const previewTheme = new URLSearchParams(location.search).get("theme");
    if (isTheme(previewTheme)) {
      document.documentElement.dataset.theme = previewTheme;
      setThemeState(previewTheme);
      return;
    }

    document.documentElement.dataset.theme = startingTheme;
    let active = true;
    const refreshTheme = async () => {
      try {
        const response = await fetch("/api/site-settings/theme", { cache: "no-store" });
        if (!response.ok) throw new Error("Theme service returned an error.");
        const data = await response.json();
        if (active && isTheme(data.theme)) {
          document.documentElement.dataset.theme = data.theme;
          setThemeState(data.theme);
          setThemeError(false);
        }
      } catch {
        if (active) setThemeError(true);
      }
    };

    const interval = window.setInterval(refreshTheme, 30000);
    window.addEventListener("focus", refreshTheme);

    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener("focus", refreshTheme);
    };
  }, [startingTheme]);

  const setTheme = useCallback((id) => {
    if (!isTheme(id)) return;
    document.documentElement.dataset.theme = id;
    setThemeState(id);
    setThemeError(false);
  }, []);

  const setFx = useCallback((level) => {
    document.documentElement.dataset.fx = level;
    try { localStorage.setItem(STORAGE.fx, level); } catch {}
    setFxState(level);
  }, []);

  return <Ctx.Provider value={{ theme, setTheme, fx, setFx, themeError }}>{children}</Ctx.Provider>;
}
