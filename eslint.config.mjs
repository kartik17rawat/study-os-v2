import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    rules: {
      // Allow apostrophes like "You're"
      "react/no-unescaped-entities": "off",

      // Allow temporary any types
      "@typescript-eslint/no-explicit-any": "warn",

      // Allow state initialization inside effects
      "react-hooks/set-state-in-effect": "off",

      // Don't require every function in dependency arrays
      "react-hooks/exhaustive-deps": "warn",

      // Don't fail build on unused variables
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
    "dist/**",
  ]),
]);
