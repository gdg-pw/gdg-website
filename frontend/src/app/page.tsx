import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";

/*
  Showcase of the colors and fonts defined in globals.css
*/

type Theme = "light" | "dark";

function readCssVariables() {
  const css = readFileSync(
    join(process.cwd(), "src/app/globals.css"),
    "utf8",
  ).replace(/\/\*[\s\S]*?\*\//g, "");

  const blocks: { selector: string; vars: Record<string, string> }[] = [];
  for (const match of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const vars: Record<string, string> = {};
    for (const declaration of match[2].split(";")) {
      const colon = declaration.indexOf(":");
      const name = declaration.slice(0, colon).trim();
      if (colon > 0 && name.startsWith("--")) {
        vars[name] = declaration.slice(colon + 1).trim();
      }
    }
    blocks.push({ selector: match[1].split(";").pop()!.trim(), vars });
  }

  return (theme: Theme) => {
    const vars: Record<string, string> = {};
    for (const { selector, vars: blockVars } of blocks) {
      if (selector.startsWith("@")) continue;
      const applies =
        selector.includes(":root") ||
        selector.includes("[data-theme]") ||
        (theme === "dark" && selector.includes('[data-theme="dark"]'));
      if (applies) Object.assign(vars, blockVars);
    }
    const resolve = (name: string): string =>
      (vars[name] ?? "?").replace(/var\((--[\w-]+)\)/g, (_, inner: string) =>
        resolve(inner),
      );
    return resolve;
  };
}

function formatColor(value: string) {
  // rgb(from #3a3f43 r g b / 0.16) -> #3A3F43 / 16%
  const withAlpha = value.match(
    /^rgb\(from (#[0-9a-f]+) r g b \/ ([\d.]+)\)$/i,
  );
  if (withAlpha) {
    return `${withAlpha[1].toUpperCase()} / ${Math.round(Number(withAlpha[2]) * 100)}%`;
  }
  return value.toUpperCase();
}

const palette = [
  ["blue-700", "blue-500", "blue-300", "blue-50"],
  ["red-700", "red-500"],
  ["pink-300", "pink-50"],
  ["yellow-700", "yellow-500", "yellow-300", "yellow-50"],
  ["green-700", "green-500", "green-300", "green-50"],
  ["gray-900", "gray-700", "gray-500", "gray-200"],
  ["white"],
];

const themeRows = [
  { label: "Tło", token: "--background", swatch: "bg-background" },
  { label: "Panel", token: "--card", swatch: "bg-card" },
  { label: "Wnętrze / nagłówek", token: "--muted", swatch: "bg-muted" },
  {
    label: "Pas",
    token: "--table-row-alternate",
    swatch: "bg-table-row-alternate",
  },
  {
    label: "Ramka komponentu",
    token: "--component-outline",
    swatch: "bg-component-outline",
  },
  {
    label: "Linia",
    token: "--table-row-divider",
    swatch: "bg-table-row-divider",
  },
  { label: "Cień pixel", token: "--pixel-shadow", swatch: "bg-pixel-shadow" },
  { label: "Tekst", token: "--foreground", swatch: "bg-foreground" },
  {
    label: "Tekst wyciszony",
    token: "--muted-foreground",
    swatch: "bg-muted-foreground",
  },
];

const themes: { theme: Theme; name: string }[] = [
  { theme: "light", name: "Jasny" },
  { theme: "dark", name: "Ciemny" },
];

const typography = [
  {
    spec: "Jersey 15 / 29px",
    use: "nagłówki",
    sample: "Ranking członków",
    className: "font-pixel text-[29px]",
  },
  {
    spec: "Jersey 15 / 20px",
    use: "przyciski, zakładki, imiona",
    sample: "Leaderboard Management Anna Kowalska",
    className: "font-pixel text-xl",
  },
  {
    spec: "Jersey 15 / 24px",
    use: "liczby",
    sample: "1 2 3 27 XP",
    className: "font-pixel text-2xl",
  },
  {
    spec: "Inter",
    use: "tekst, opisy",
    sample: "Pixelartowe komponenty z lekko zaokrąglonymi rogami.",
    className: "font-sans text-sm",
  },
  {
    spec: "Geist Mono",
    use: "kod, wartości",
    sample: "#2359C5 --gdg-blue-700",
    className: "font-mono text-sm",
  },
];

// Plain HTML button: this file renders on the server (it reads globals.css),
// so the click handler is attached by an inline script in the browser.
const themeToggleScript = `
document.getElementById("theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
});
`;

function ThemeToggle() {
  return (
    <>
      <button
        id="theme-toggle"
        type="button"
        className="h-16 w-32 rounded-md bg-section-management text-white"
      >
        Zmień motyw
      </button>
      <script dangerouslySetInnerHTML={{ __html: themeToggleScript }} />
    </>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-md border-2 border-component-outline bg-card p-6 shadow-[0_4px_0_0] shadow-component-pixel-shadow">
      <h2 className="mb-4 font-pixel text-2xl">{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  const resolver = readCssVariables();
  const resolve = { light: resolver("light"), dark: resolver("dark") };

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-pixel text-[29px]">Kolory i typografia - v2</h1>
          <p className="text-sm text-muted-foreground">
            Pixelartowe komponenty z lekko zaokrąglonymi rogami na gładkim tle z
            sylwetką corgi.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <Card title="Paleta koła">
        <p className="mb-4 text-sm text-muted-foreground">
          Oficjalna paleta GDG on Campus PW. Sekcje: Development = czerwony,
          Marketing = żółty, Management = niebieski. W jasnym motywie akcenty w
          wersjach 700.
        </p>
        <div className="flex flex-col gap-4">
          {palette.map((row) => (
            <div key={row[0]} className="flex flex-wrap gap-4">
              {row.map((name) => (
                <div key={name} className="w-24">
                  <div
                    className="h-12 rounded-sm border border-component-outline"
                    style={{ backgroundColor: `var(--gdg-${name})` }}
                  />
                  <p className="mt-2 font-pixel text-base capitalize">
                    {name.replace("-", " ")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatColor(resolve.light(`--gdg-${name}`))}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Card>

      <Card title="Motywy">
        <div className="grid gap-6 md:grid-cols-2">
          {themes.map(({ theme, name }) => (
            <div
              key={theme}
              data-theme={theme}
              className="rounded-md border-2 border-component-outline bg-card p-4 text-foreground"
            >
              <h3 className="mb-3 font-pixel text-xl">{name}</h3>
              <ul className="flex flex-col gap-2 text-sm">
                {themeRows.map(({ label, token, swatch }) => (
                  <li key={token} className="flex items-center gap-3">
                    <span
                      className={`size-6 shrink-0 rounded-sm border border-component-outline ${swatch}`}
                    />
                    <span className="flex-1">{label}</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {formatColor(resolve[theme](token))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Zasada jasnego motywu: akcenty i panele nigdy w kolorze tła (kremowy
          Yellow 50) - tylko chłodne szarości, bo wtedy sie wszystko zlewa.
        </p>
      </Card>

      <Card title="Typografia">
        <div className="flex flex-col gap-5">
          {typography.map(({ spec, use, sample, className }) => (
            <div
              key={spec}
              className="grid items-baseline gap-2 md:grid-cols-[12rem_1fr]"
            >
              <p className="text-sm text-muted-foreground">
                {spec}
                <br />
                {use}
              </p>
              <p className={className}>{sample}</p>
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}
