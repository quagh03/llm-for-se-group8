const { defineConfig, devices } = require("@playwright/test");

const databaseUrl =
  process.env.DATABASE_URL || "postgres://medbook:medbook@localhost:55432/medbook";
const port = 4317;

process.env.DATABASE_URL = databaseUrl;

module.exports = defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 120000,
  expect: { timeout: 20000 },
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "playwright-report" }],
  ],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
    screenshot: "on",
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: "node server.js",
    url: `http://127.0.0.1:${port}/health`,
    reuseExistingServer: false,
    timeout: 120000,
    env: {
      ...process.env,
      PORT: String(port),
      DATABASE_URL: databaseUrl,
    },
  },
});
