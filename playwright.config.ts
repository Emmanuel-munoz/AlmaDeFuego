import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3287";
export default defineConfig({
  testDir: "./tests/browser",
  workers: 2,
  use: { baseURL, channel: process.env.PLAYWRIGHT_CHANNEL || undefined, reducedMotion: "reduce" },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3287",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60000,
  },
});
