import React, { createContext, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import type { Localized } from "./LanguageContext";

export type Theme = "light" | "dark" | "dimmed";

// eslint-disable-next-line react-refresh/only-export-components
export const themes: { id: Theme; label: Localized }[] = [
  { id: "light", label: { en: "Light theme", fr: "Thème clair", ar: "مظهر فاتح" } },
  { id: "dark", label: { en: "Dark theme", fr: "Thème sombre", ar: "مظهر داكن" } },
  { id: "dimmed", label: { en: "Soft dark theme", fr: "Thème sombre doux", ar: "مظهر داكن خافت" } },
];

interface ThemeContextType {
  theme: Theme;
  /** Pass the click position to open the new theme as a circle from there. */
  setTheme: (theme: Theme, from?: { x: number; y: number }) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const getInitialTheme = (): Theme => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark" || saved === "dimmed") return saved;
  } catch {
    // storage unavailable; fall through to system preference
  }
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

const apply = (theme: Theme) => {
  document.documentElement.classList.toggle("dark", theme !== "light");
  document.documentElement.classList.toggle("dimmed", theme === "dimmed");
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setState] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    apply(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const setTheme: ThemeContextType["setTheme"] = (next, from) => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!from || reduce || !doc.startViewTransition) {
      setState(next);
      return;
    }
    const { x, y } = from;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    doc
      .startViewTransition(() => {
        flushSync(() => setState(next));
        apply(next);
      })
      .ready.then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => undefined);
  };

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
