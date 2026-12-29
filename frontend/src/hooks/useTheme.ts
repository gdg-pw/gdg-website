"use client";

import { useEffect, useSyncExternalStore } from "react";

export type ThemePreference = "light" | "dark" | "system";

// TODO: przenieść wybór motywu z localStorage do ciasteczek, żeby serwer mógł od razu renderować stronę w dobrym motywie
const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

let current: ThemePreference | null = null;
const listeners = new Set<() => void>();

function parsePreference(value: string | null): ThemePreference {
  return value === "light" || value === "dark" ? value : "system";
}

function getPreference(): ThemePreference {
  if (current === null) {
    try {
      current = parsePreference(localStorage.getItem(STORAGE_KEY));
    } catch {
      current = "system";
    }
  }
  return current;
}

function setPreference(preference: ThemePreference) {
  current = preference;
  try {
    localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    current = parsePreference(event.newValue);
    listener();
  };

  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme() {
  const preference = useSyncExternalStore<ThemePreference | null>(
    subscribe,
    getPreference,
    () => null,
  );

  useEffect(() => {
    if (preference === null) return;

    const media = window.matchMedia(DARK_QUERY);
    const applyTheme = () => {
      const isDark =
        preference === "dark" || (preference === "system" && media.matches);
      document.documentElement.dataset.theme = isDark ? "dark" : "light";
    };

    applyTheme();
    if (preference !== "system") return;

    media.addEventListener("change", applyTheme);
    return () => media.removeEventListener("change", applyTheme);
  }, [preference]);

  return { preference, setPreference };
}
