const { defineConfig } = require("@playwright/test");
const path = require("path");

module.exports = defineConfig({
  testDir: "./tests/e2e",
  timeout: 30000,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // Electron apps can't run in parallel easily
  use: {
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  // Launch args for the Electron app under test
  projects: [
    {
      name: "electron",
      use: {},
    },
  ],
});
