import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  use: {
    baseURL: "http://127.0.0.1:4177",
  },
  webServer: {
    command: "node ../elements/tests/server.mjs",
    port: 4177,
    reuseExistingServer: true,
  },
});
