import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";
import antiSlop from "./tools/oxlint/anti-slop/index.ts";
import antiSlopEffect from "./tools/oxlint/anti-slop/effect/index.ts";

export default defineConfig({
  ...cloudflare,
  ignorePatterns: [
    ...(cloudflare.ignorePatterns ?? []),
    "tools/oxlint/anti-slop/**",
    "**/dist/**",
    "**/generated/**",
    ".agents/**",
    ".codex/**",
  ],
  jsPlugins: [
    ...(cloudflare.jsPlugins ?? []),
    {
      name: "anti-slop-effect",
      specifier: "./tools/oxlint/anti-slop/effect/index.ts",
    },
    { name: "anti-slop", specifier: "./tools/oxlint/anti-slop/index.ts" },
  ],
  rules: {
    ...cloudflare.rules,
    "oxc/no-accumulating-spread": "error",
    ...Object.fromEntries(
      Object.keys(antiSlop.rules).map((name) => [`anti-slop/${name}`, "error"]),
    ),
    ...Object.fromEntries(
      Object.keys(antiSlopEffect.rules).map((name) => [
        `anti-slop-effect/${name}`,
        "error",
      ]),
    ),
    "anti-slop/no-runtime-typeof": ["error", { allowInTypeGuards: true }],
    "unicorn/consistent-function-scoping": "off",
    "unicorn/prefer-number-properties": ["error", { checkNaN: false }],
    "unicorn/catch-error-name": ["error", { ignore: ["^cause$"] }],
    "typescript/no-unsafe-type-assertion": "off",
  },
  overrides: [
    ...(cloudflare.overrides ?? []),
    {
      files: ["tests/**"],
      rules: {
        "typescript/no-explicit-any": "off",
        "typescript/no-non-null-assertion": "off",
        "typescript/no-unsafe-argument": "off",
        "typescript/no-unsafe-assignment": "off",
        "typescript/no-unsafe-member-access": "off",
        "typescript/only-throw-error": "off",
        "typescript/unbound-method": "off",
        "prefer-promise-reject-errors": "off",
      },
    },
    {
      files: ["scripts/**"],
      rules: { "no-console": "off" },
    },
    {
      files: ["**/*.svelte"],
      globals: {
        $bindable: "readonly",
        $derived: "readonly",
        $effect: "readonly",
        $host: "readonly",
        $inspect: "readonly",
        $props: "readonly",
        $state: "readonly",
        $updates: "readonly",
      },
    },
  ],
});
