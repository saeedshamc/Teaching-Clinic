# جلسه ۶۸ — تست با Vitest

## اهداف یادگیری
- چرا Vitest برای Electron مناسب است
- تنظیم Vitest برای پروژه‌های Electron
- تست کردن main process (Node environment)
- تست کردن renderer (jsdom/happy-dom)
- mock کردن Electron APIs
- coverage report

## پیش‌نیازها
- جلسه ۵: TypeScript
- آشنایی با npm scripts

## مدت زمان پیشنهادی
۵۰ دقیقه

## چرا Vitest؟

- سریع (Vite-powered)
- ESM-native
- TypeScript پشتیبانی built-in
- Jest-compatible API (`describe`, `it`, `expect`, `vi.mock`)
- Watch mode عالی برای TDD

## ساختار تست

```
src/
├── main/           # Electron main code
│   ├── index.js
│   └── services/   # business logic (pure functions — easy to test)
├── preload/
├── renderer/
└── tests/          # or *.test.js next to source
    ├── unit/       # pure logic tests
    └── integration/ # Electron API tests (mocked)
```

**اصل مهم:** business logic را از Electron APIs جدا کنید تا قابل تست باشد.

```js
// src/main/services/calculator.js — pure, testable
function add(a, b) { return a + b; }
function divide(a, b) {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}
module.exports = { add, divide };

// src/main/index.js — Electron glue (not unit-tested directly)
const { ipcMain } = require("electron");
const calc = require("./services/calculator");
ipcMain.handle("calc:divide", (_e, a, b) => calc.divide(a, b));
```

## تنظیم Vitest

```js
// vitest.config.js
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",        // main process tests
    include: ["src/**/*.test.js", "tests/**/*.test.js"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
    },
  },
});
```

برای renderer tests:
```js
// vitest.config.renderer.js
export default defineConfig({
  test: {
    environment: "jsdom",  // or "happy-dom"
    include: ["src/renderer/**/*.test.js"],
  },
});
```

## Mock کردن Electron

```js
// tests/mocks/electron.js
export const ipcMain = {
  handlers: new Map(),
  handle(channel, fn) { this.handlers.set(channel, fn); },
  on(channel, fn) { this.handlers.set(channel, fn); },
};
export const BrowserWindow = vi.fn(() => ({
  loadFile: vi.fn(),
  webContents: { send: vi.fn(), openDevTools: vi.fn() },
  on: vi.fn(),
}));
export const app = {
  whenReady: vi.fn(() => Promise.resolve()),
  on: vi.fn(),
};
```

```js
// tests/unit/ipc.test.js
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ipcMain } from "../../src/main/index.js"; // mocked

describe("IPC handlers", () => {
  it("calc:divide returns correct result", async () => {
    const handler = ipcMain.handlers.get("calc:divide");
    const result = await handler({}, 10, 2);
    expect(result).toBe(5);
  });

  it("calc:divide throws on division by zero", async () => {
    const handler = ipcMain.handlers.get("calc:divide");
    await expect(handler({}, 10, 0)).rejects.toThrow("Division by zero");
  });
});
```

## کد جلسه
`src/` — پروژهٔ کامل با:
- `services/` — pure business logic
- `tests/` — Vitest tests برای services و IPC
- `vitest.config.js`
- npm scripts: `test`, `test:watch`, `test:coverage`

```bash
cd src && npm install && npm test
```

## نکات
- Electron modules را mock کنید — در test environment وجود ندارند
- Business logic را pure نگه دارید — وابسته به Electron API نباشد
- `vi.mock` برای module-level mocking
- `vi.spyOn` برای spying روی functions
- Coverage target: >80% برای services

## خطاهای رایج
- `Cannot find module 'electron'` → electron را mock کنید
- تست‌هایی که به GUI نیاز دارند → از Playwright (جلسهٔ ۷۰) استفاده کنید
- Async tests بدون `await` → flakey tests
- Mock کردن بیش از حد → تست واقعی منطق نیست

## جمع‌بندی
- Vitest برای unit و integration tests
- Mock Electron APIs
- Pure functions برای testability
- جلسه بعد: Jest و Mocking عمیق
