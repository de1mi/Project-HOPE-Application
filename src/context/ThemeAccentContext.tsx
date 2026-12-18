"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useLinkedPartners } from "./LinkedPartnersContext";

export type AccentTheme = "pink" | "blue" | "teal";
export type AccentPreference = "auto" | AccentTheme;

interface ThemeAccentContextValue {
  /** User preference: "auto" derives from active account role; or explicit override */
  preference: AccentPreference;
  /** Resolved active accent theme applied to [data-theme-accent] */
  activeTheme: AccentTheme;
  /** Human-readable label for current accent mode */
  activeLabel: string;
  setPreference: (pref: AccentPreference) => void;
}

const STORAGE_KEY_ACCENT = "projecthope_theme_accent_pref_v1";

const ThemeAccentContext = createContext<ThemeAccentContextValue | null>(null);

export function ThemeAccentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { viewer } = useLinkedPartners();
  const [preference, setPreferenceState] = useState<AccentPreference>("auto");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_ACCENT);
      if (
        saved === "auto" ||
        saved === "pink" ||
        saved === "blue" ||
        saved === "teal"
      ) {
        setPreferenceState(saved);
      }
    } catch {
      // Ignore storage read errors
    }
    setHydrated(true);
  }, []);

  // Derive default role accent:
  // Primary Enrollee (Wife) -> Warm Rose / Blush Pink
  // Supporting Partner (Husband / Spouse / Co-Financier) -> Crisp Royal Blue
  // Other Linked Viewers (Womb Watcher / Well Wisher) -> Clinical Teal (Neutral)
  const roleDerivedTheme: AccentTheme =
    viewer.type === "principal"
      ? "pink"
      : viewer.role === "Spouse"
      ? "blue"
      : "teal";

  const activeTheme: AccentTheme =
    preference === "auto" ? roleDerivedTheme : preference;

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme-accent", activeTheme);
    }
  }, [activeTheme]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY_ACCENT, preference);
    } catch {
      // Ignore storage write errors
    }
  }, [preference, hydrated]);

  const setPreference = (pref: AccentPreference) => {
    setPreferenceState(pref);
  };

  const activeLabel =
    activeTheme === "pink"
      ? "Blush Pink"
      : activeTheme === "blue"
      ? "Royal Blue"
      : "Clinical Teal";

  return (
    <ThemeAccentContext.Provider
      value={{
        preference,
        activeTheme,
        activeLabel,
        setPreference,
      }}
    >
      {children}
    </ThemeAccentContext.Provider>
  );
}

export function useThemeAccent() {
  const ctx = useContext(ThemeAccentContext);
  if (!ctx) {
    throw new Error("useThemeAccent must be used within a ThemeAccentProvider");
  }
  return ctx;
}
