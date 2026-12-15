import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx}"],
    ...betterTailwindcss.configs.recommended,
    rules: {
      ...betterTailwindcss.configs.recommended.rules,
      // Class order and line wrapping are handled by Prettier
      // (prettier-plugin-tailwindcss), so they are off here to avoid conflicts.
      "better-tailwindcss/enforce-consistent-class-order": "off",
      "better-tailwindcss/enforce-consistent-line-wrapping": "off",
      // Colors come only from the tokens in globals.css.
      "better-tailwindcss/no-restricted-classes": [
        "error",
        {
          restrict: [
            {
              // bg-[#fff], text-[rgb(0_0_0)], border-[var(--gdg-blue-700)]
              pattern: "\\[(?:#|rgba?\\(|hsla?\\(|oklch\\(|var\\()",
              message:
                "Arbitrary color values are not allowed. Use a token from globals.css.",
            },
            {
              // bg-(--gdg-blue-700), the Tailwind v4 shorthand for var()
              pattern: "-\\(--",
              message:
                "CSS variables in classes are not allowed. Use a token from globals.css.",
            },
            {
              // Tailwind's default palette: bg-blue-500, text-zinc-50 ... (white and black are allowed, see globals.css)
              pattern:
                "(?<=^|:)(?:bg|text|border(?:-[xytrblse])?|ring|outline|fill|stroke|shadow|divide|decoration|accent|caret|placeholder|from|via|to)-(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d+)(?:/\\S+)?$",
              message:
                'Tailwind default palette color "$0" is not allowed. Use a token from globals.css.',
            },
          ],
        },
      ],
    },
    settings: {
      "better-tailwindcss": {
        entryPoint: "src/app/globals.css",
      },
    },
  },
  // Must stay last: turns off ESLint rules that conflict with Prettier.
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
