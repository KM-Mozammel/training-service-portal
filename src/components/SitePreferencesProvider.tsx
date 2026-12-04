"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type SiteLanguage = "bn" | "en";
export type SiteTheme = "light" | "dark";

interface SitePreferenceValues {
  language: SiteLanguage;
  theme: SiteTheme;
}

interface SitePreferences extends SitePreferenceValues {
  setLanguage: (language: SiteLanguage) => void;
  setTheme: (theme: SiteTheme) => void;
}

const DEFAULT_PREFERENCES: SitePreferenceValues = {
  language: "bn",
  theme: "light",
};

let preferences = DEFAULT_PREFERENCES;
let initialized = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return preferences;
}

function getServerSnapshot() {
  return DEFAULT_PREFERENCES;
}

function applyPreferences(nextPreferences: SitePreferenceValues) {
  document.documentElement.lang = nextPreferences.language;
  document.documentElement.dataset.theme = nextPreferences.theme;
}

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function initializePreferences() {
  if (initialized) {
    return;
  }

  const storedLanguage = window.localStorage.getItem("site-language");
  const storedTheme = window.localStorage.getItem("site-theme");
  const theme =
    storedTheme === "light" || storedTheme === "dark"
      ? storedTheme
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

  preferences = {
    language: storedLanguage === "bn" || storedLanguage === "en"
      ? storedLanguage
      : DEFAULT_PREFERENCES.language,
    theme,
  };
  initialized = true;
  applyPreferences(preferences);
  notifyListeners();
}

function updatePreferences(nextPreferences: SitePreferenceValues) {
  initializePreferences();
  preferences = nextPreferences;
  applyPreferences(preferences);
  window.localStorage.setItem("site-language", preferences.language);
  window.localStorage.setItem("site-theme", preferences.theme);
  notifyListeners();
}

function setLanguage(language: SiteLanguage) {
  updatePreferences({ ...preferences, language });
}

function setTheme(theme: SiteTheme) {
  updatePreferences({ ...preferences, theme });
}

const SitePreferencesContext = createContext<SitePreferences | null>(null);

export function SitePreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const currentPreferences = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    initializePreferences();
  }, []);

  return (
    <SitePreferencesContext.Provider
      value={{ ...currentPreferences, setLanguage, setTheme }}
    >
      {children}
    </SitePreferencesContext.Provider>
  );
}

export function useSitePreferences() {
  const preferences = useContext(SitePreferencesContext);

  if (!preferences) {
    throw new Error(
      "useSitePreferences must be used within SitePreferencesProvider",
    );
  }

  return preferences;
}
