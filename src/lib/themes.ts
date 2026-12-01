export type ThemeKey = "red-premium" | "dark";

export interface ThemeColors {
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  border: string;
  text: string;
  textSecondary: string;
  muted: string;
  gradient: string;
  glow: string;
  glowHover: string;
}

export interface Theme {
  key: ThemeKey;
  label: string;
  preview: string;
  colors: ThemeColors;
}

export const themes: Record<ThemeKey, Theme> = {
  "red-premium": {
    key: "red-premium",
    label: "Red Premium",
    preview: "#E83960",
    colors: {
      background: "#290C18",
      surface: "#34101E",
      primary: "#E83960",
      secondary: "#881534",
      border: "#6B1327",
      text: "#FFFFFF",
      textSecondary: "rgba(255,255,255,0.75)",
      muted: "rgba(255,255,255,0.55)",
      gradient: "linear-gradient(135deg, #E83960 0%, #881534 100%)",
      glow: "0 0 20px rgba(232,57,96,0.35)",
      glowHover: "0 0 30px rgba(232,57,96,0.55)",
    },
  },
  dark: {
    key: "dark",
    label: "Dark",
    preview: "#FFFFFF",
    colors: {
      background: "#0A0A0A",
      surface: "#141414",
      primary: "#E5E5E5",
      secondary: "#525252",
      border: "#262626",
      text: "#FFFFFF",
      textSecondary: "rgba(255,255,255,0.75)",
      muted: "#E5E5E5",
      gradient: "linear-gradient(135deg, #E5E5E5 0%, #525252 100%)",
      glow: "0 0 20px #E5E5E5",
      glowHover: "0 0 30px #E5E5E5",
    },
  },
};

export const DEFAULT_THEME: ThemeKey = "red-premium";
export const THEME_STORAGE_KEY = "portfolio-theme";
