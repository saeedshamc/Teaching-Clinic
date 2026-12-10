# جلسه ۶۹ — Jest و Mocking عمیق

## اهداف یادگیری
- Jest در مقابل Vitest — چه زمانی کدام
- `jest.mock` و module mocking
- `jest.fn`، `jest.spyOn`، `jest.useFakeTimers`
- mock کردن Electron modules
- mock کردن filesystem و network
- snapshot testing
- تست‌های async و error handling

## پیش‌نیازها
- جلسه ۶۸: Vitest

## مدت زمان پیشنهادی
۵۰ دقیقه

## Jest vs Vitest

| | Jest | Vitest |
|---|---|---|
| سرعت | کندتر (babel transform) | سریع‌تر (Vite native) |
| ESM | نیازمند babel | native |
| Electron | well-established | newer |
| mocking | `jest.mock` | `vi.mock` (سازگار) |

هر دو API مشابه دارند. این جلسه Jest را عمیق بررسی می‌کنیم چون هنوز در پروژه‌های Electron قدیمی‌تر استفاده می‌شود.

## Mock کردن Electron

```js
// __mocks__/electron.js — manual mock
const { EventEmitter } = require("events");

const ipcMainHandlers = new Map();
const ipcMain = {
  handle: jest.fn((channel, fn) => ipcMainHandlers.set(channel, fn)),
  on: jest.fn((channel, fn) => ipcMainHandlers.set(channel, fn)),
  removeHandler: jest.fn((channel) => ipcMainHandlers.delete(channel)),
};

const BrowserWindow = jest.fn(() => ({
  loadFile: jest.fn(),
  loadURL: jest.fn(),
  webContents: {
    send: jest.fn(),
    openDevTools: jest.fn(),
    on: jest.fn(),
    setWindowOpenHandler: jest.fn(),
  },
  on: jest.fn(),
  show: jest.fn(),
  hide: jest.fn(),
}));

const app = {
  whenReady: jest.fn(() => Promise.resolve()),
  on: jest.fn(),
  quit: jest.fn(),
  getPath: jest.fn(() => "/mock/userData"),
  isPackaged: false,
};

module.exports = { ipcMain, BrowserWindow, app, ipcRenderer: {}, contextBridge: {} };
```

```js
// tests/ipc.test.js
jest.mock("electron"); // uses __mocks__/electron.js
const { ipcMain } = require("electron");
require("../src/main/index.js"); // registers handlers

test("calc:add handler works", async () => {
  const handler = ipcMainHandlers.get("calc:add");
  expect(await handler({}, 2, 3)).toBe(5);
});
```

## jest.fn و jest.spyOn

```js
// jest.fn — mock function
const mockFn = jest.fn((x) => x * 2);
mockFn(5); // 10
expect(mockFn).toHaveBeenCalledWith(5);
expect(mockFn).toHaveBeenCalledTimes(1);

// jest.spyOn — spy on existing method
const obj = { method: () => "original" };
const spy = jest.spyOn(obj, "method").mockReturnValue("mocked");
obj.method(); // "mocked"
expect(spy).toHaveBeenCalled();
spy.mockRestore(); // restore original
```

## Fake Timers

```js
test("debounce works", () => {
  jest.useFakeTimers();
  const fn = jest.fn();
  const debounced = debounce(fn, 100);
  debounced();
  debounced();
  expect(fn).not.toHaveBeenCalled();
  jest.advanceTimersByTime(100);
  expect(fn).toHaveBeenCalledTimes(1);
  jest.useRealTimers();
});
```

## Mock کردن fs

```js
jest.mock("fs", () => ({
  readFileSync: jest.fn(() => "file content"),
  writeFileSync: jest.fn(),
  existsSync: jest.fn(() => true),
}));
```

## کد جلسه
`src/` — پروژهٔ کامل با:
- `services/` — business logic
- `__mocks__/electron.js` — manual mock
- `tests/` — Jest tests با mocking
- `jest.config.js`

```bash
cd src && npm install && npm test
```

## نکات
- `jest.mock` hoisted به بالای file — مراقب باشید
- `jest.requireActual` برای partial mock
- `beforeEach` برای reset mocks: `jest.clearAllMocks()`
- async tests: `await expect(promise).rejects.toThrow()`

## خطاهای رایج
- `jest.mock` بعد از import → hoisting problem؛ mock را بالای file بگذارید
- فراموش کردن `jest.clearAllMocks()` → state leak بین tests
- mock کردن بیش از حد → تست واقعی نیست
- fake timers با async → `jest.advanceTimersByTimeAsync`

## جمع‌بندی
- Jest برای پروژه‌هایی که Jest دارند
- Manual mocks برای Electron
- spyOn برای partial mocking
- جلسه بعد: Playwright برای Electron
