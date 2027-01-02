import js from "@eslint/js";
import importPlugin from "eslint-plugin-import";
import globals from "globals";
import tseslint from "typescript-eslint";

const packageDirs = [
  "packages/tokens",
  "packages/contracts",
  "packages/elements",
  "packages/catalog",
  "apps/storybook",
  "apps/demo",
  "apps/starter",
  "evals",
];

const extraneousRule = (packageDir) => [
  "error",
  {
    devDependencies: true,
    optionalDependencies: false,
    peerDependencies: false,
    bundledDependencies: false,
    packageDir,
  },
];

export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/storybook-static/**",
      "**/coverage/**",
      "**/node_modules/**",
      "openspec/**",
      "prompt/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,ts}"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
    plugins: {
      import: importPlugin,
    },
    settings: {
      "import/resolver": {
        typescript: {
          project: ["./packages/*/tsconfig.json", "./apps/*/tsconfig.json", "./evals/tsconfig.json"],
        },
        node: true,
      },
      "import/no-unresolved": "error",
    },
    rules: {
      "import/no-unresolved": "error",
      "import/no-extraneous-dependencies": extraneousRule("."),
    },
  },
  ...packageDirs.map((dir) => ({
    files: [`${dir}/**/*.{js,mjs,cjs,ts}`],
    rules: {
      "import/no-extraneous-dependencies": extraneousRule(`./${dir}`),
    },
  })),
);
