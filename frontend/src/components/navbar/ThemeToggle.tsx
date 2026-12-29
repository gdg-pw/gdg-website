"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useId } from "react";
import { useTheme } from "@/hooks/useTheme";

const options = [
  { value: "light", label: "Jasny motyw", Icon: Sun },
  { value: "dark", label: "Ciemny motyw", Icon: Moon },
  { value: "system", label: "Motyw systemowy", Icon: Monitor },
] as const;

export function ThemeToggle() {
  const name = useId();
  const { preference, setPreference } = useTheme();

  const selectedIndex = options.findIndex(({ value }) => value === preference);

  return (
    <div
      role="radiogroup"
      aria-label="Motyw strony"
      className="relative inline-flex shrink-0 rounded-md border-2 border-component-outline bg-muted p-1"
    >
      {selectedIndex >= 0 && (
        <span
          aria-hidden="true"
          className="absolute top-1 left-1 size-8 rounded-sm bg-card shadow-sm transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(${selectedIndex * 100}%)` }}
        />
      )}

      {options.map(({ value, label, Icon }) => (
        <label
          key={value}
          title={label}
          className="relative flex size-8 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground has-checked:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-foreground"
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
