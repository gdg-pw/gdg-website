"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useId, useSyncExternalStore } from "react";

type ThemePreference = "light" | "dark" | "system";

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

const options = [
  { value: "light", label: "Jasny motyw", Icon: Sun },
  { value: "dark", label: "Ciemny motyw", Icon: Moon },
  { value: "system", label: "Motyw systemowy", Icon: Monitor },
] as const;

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

export function ThemeToggle() {
  const name = useId();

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

  const selectedIndex = options.findIndex(({ value }) => value === preference);

  return (
    <div
      role="radiogroup"
      aria-label="Motyw strony"
      className="relative inline-flex shrink-0 rounded-xl border border-component-outline bg-muted p-1"
    >
      {selectedIndex >= 0 && (
        <span
          aria-hidden="true"
          className="absolute top-1 left-1 size-8 rounded-md bg-card shadow-sm transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(${selectedIndex * 100}%)` }}
        />
      )}

      {options.map(({ value, label, Icon }) => (
        <label
          key={value}
          title={label}
          className="relative flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground has-checked:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-foreground"
        >
          <input
            type="radio"
            name={name}
            value={value}
            checked={preference === value}
            onChange={() => setPreference(value)}
            aria-label={label}
            className="sr-only"
          />
          <Icon aria-hidden="true" className="size-4" />
        </label>
      ))}
    </div>
  );
}
