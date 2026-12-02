import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  use: { baseURL: "http://localhost:3100" },
  webServer: {
    command: "npm run dev -- --port 3100",
    url: "http://localhost:3100",
    // The tests pin the clock around this launch day, whatever the real one is.
    env: { TWEETDLE_FIXTURES: "1", NEXT_PUBLIC_LAUNCH_DATE: "2026-11-15", NEXT_PUBLIC_TOPICS_LAUNCH_DATE: "2026-11-15" },
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
