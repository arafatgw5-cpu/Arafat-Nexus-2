"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  themes,
  type Theme,
  type ThemeKey,
} from "@/lib/themes";

interface ThemeContextValue {
  theme: Theme;
  themeKey: ThemeKey;
  setTheme: (key: ThemeKey) => void;
  allThemes: Theme[];
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
};

function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  const c = theme.colors;
  root.style.setProperty("--color-bg", c.background);
  root.style.setProperty("--color-surface", c.surface);
  root.style.setProperty("--color-primary", c.primary);
  root.style.setProperty("--color-secondary", c.secondary);
  root.style.setProperty("--color-border", c.border);
  root.style.setProperty("--color-text", c.text);
  root.style.setProperty("--color-text-sec", c.textSecondary);
  root.style.setProperty("--color-muted", c.muted);
  root.style.setProperty("--color-gradient", c.gradient);
  root.style.setProperty("--color-glow", c.glow);
  root.style.setProperty("--color-glow-hover", c.glowHover);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeKey, setThemeKey] = useState<ThemeKey>(DEFAULT_THEME);

  useEffect(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeKey | null;
    const initial: ThemeKey = saved && themes[saved] ? saved : DEFAULT_THEME;
    setThemeKey(initial);
    applyTheme(themes[initial]);
  }, []);

  const setTheme = useCallback((key: ThemeKey) => {
    if (!themes[key]) return;
    setThemeKey(key);
    applyTheme(themes[key]);
    localStorage.setItem(THEME_STORAGE_KEY, key);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme: themes[themeKey],
        themeKey,
        setTheme,
        allThemes: Object.values(themes),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
