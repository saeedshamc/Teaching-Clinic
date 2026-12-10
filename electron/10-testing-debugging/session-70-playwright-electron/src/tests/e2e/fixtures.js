const path = require("path");
const { test: base, expect } = require("@playwright/test");

const APP_PATH = path.join(__dirname, "..", "..");

exports.APP_PATH = APP_PATH;
exports.expect = expect;

exports.test = base.extend({
  electronApp: async ({}, use) => {
    const { _electron: electron } = require("@playwright/test");
    const app = await electron.launch({ args: [APP_PATH] });
    await use(app);
    await app.close();
  },
  window: async ({ electronApp }, use) => {
    const win = await electronApp.firstWindow();
    await use(win);
  },
});
