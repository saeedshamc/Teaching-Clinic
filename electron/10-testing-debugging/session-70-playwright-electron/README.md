# جلسه ۷۰ — تست E2E با Playwright برای Electron

## اهداف یادگیری
- چرا E2E test برای Electron مهم است
- `@playwright/test` با `_electron.launch`
- تست کردن renderer UI
- تست کردن IPC از طریق UI
- screenshot و video recording
- CI integration

## پیش‌نیازها
- جلسه ۶۸: Vitest
- آشنایی با Playwright (اختیاری)

## مدت زمان پیشنهادی
۵۰ دقیقه

## چرا Playwright؟

Playwright تنها framework تست E2E است که Electron را native پشتیبانی می‌کند:
- `_electron.launch()` — اجرای واقعی Electron app
- دسترسی به `BrowserWindow` objects
- `page` object برای هر window
- screenshot, video, trace

## نصب

```bash
npm install --save-dev @playwright/test
npx playwright install
```

## ساختار

```
src/
├── src/           # Electron app
│   ├── main/
│   ├── preload/
│   └── renderer/
├── tests/
│   └── e2e/
│       ├── app.spec.js
│       └── fixtures.js
└── playwright.config.js
```

## playwright.config.js

```js
const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests/e2e",
  timeout: 30000,
  retries: process.env.CI ? 2 : 0,
  use: {
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
});
```

## تست

```js
// tests/e2e/app.spec.js
const { test, expect, _electron: electron } = require("@playwright/test");
const path = require("path");

test("app launches and shows window", async () => {
  const electronApp = await electron.launch({
    args: [path.join(__dirname, "..", "..", "src")],
  });

  const window = await electronApp.firstWindow();
  await expect(window).toHaveTitle(/My App/);
  await window.screenshot({ path: "test-results/launch.png" });

  await electronApp.close();
});
```

## تست IPC از طریق UI

```js
test("calculator works", async () => {
  const electronApp = await electron.launch({ args: [APP_PATH] });
  const window = await electronApp.firstWindow();

  await window.fill("#a", "10");
  await window.fill("#b", "5");
  await window.click("text=Add");
  await expect(window.locator("#result")).toHaveText("15");

  await electronApp.close();
});
```

## تست چند window

```js
test("opens settings window", async () => {
  const electronApp = await electron.launch({ args: [APP_PATH] });
  const mainWindow = await electronApp.firstWindow();

  await mainWindow.click("#settings-btn");
  const settingsWindow = await electronApp.waitForEvent("window");
  await expect(settingsWindow).toHaveTitle(/Settings/);

  await electronApp.close();
});
```

## Fixtures

```js
// tests/e2e/fixtures.js
const { test: base } = require("@playwright/test");
const path = require("path");

const APP_PATH = path.join(__dirname, "..", "..", "src");

exports.test = base.extend({
  electronApp: async ({}, use) => {
    const app = await electron.launch({ args: [APP_PATH] });
    await use(app);
    await app.close();
  },
  window: async ({ electronApp }, use) => {
    const win = await electronApp.firstWindow();
    await use(win);
  },
});
exports.expect = base.expect;
```

## کد جلسه
`src/` — پروژهٔ کامل با:
- Electron app ساده (calculator + notes)
- `tests/e2e/` — Playwright tests
- `playwright.config.js`
- npm scripts: `test:e2e`, `test:e2e:ui`

```bash
cd src && npm install && npx playwright install && npm run test:e2e
```

## نکات
- Electron app باید در dev mode یا با `ELECTRON_RUN_AS_NODE` appropriate باشد
- `electron.launch` منتظر `ready-to-show` می‌ماند
- برای CI: `xvfb` روی Linux، headed mode روی Windows/macOS
- `trace: "on"` برای debug کامل

## خطاهای رایج
- `electron.launch` timeout → app crash در startup؛ لاگ main process را چک کنید
- `firstWindow` hang → window load نشد؛ `loadFile` path را چک کنید
- flaky tests → از `waitForSelector` به‌جای `waitForTimeout` استفاده کنید
- CI failure → display server لازم است (`xvfb-run`)

## جمع‌بندی
- Playwright برای E2E واقعی
- `_electron.launch` برای اجرای app
- fixtures برای reusable setup
- جلسه بعد: Debugging
