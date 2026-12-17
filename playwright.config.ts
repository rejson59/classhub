import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  workers: process.env.CI ? 2 : undefined,
  use: {
    baseURL: "http://127.0.0.1:3100",
    browserName: "chromium",
    // GitHub's Ubuntu runner already has Chrome; locally use Playwright's Chromium.
    channel: process.env.CI ? "chrome" : undefined,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100/programowanie-aplikacji-internetowych/",
    timeout: 120_000,
    reuseExistingServer: !process.env.CI,
  },
});
