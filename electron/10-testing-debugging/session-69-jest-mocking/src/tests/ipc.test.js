// Integration test: verify IPC handlers are registered correctly.
jest.mock("electron");

const { ipcMain, ipcMainHandlers, app } = require("electron");

// Require main AFTER mock is set up — registers handlers once.
require("../src/main/index.js");

describe("IPC handlers", () => {
  test("app.whenReady was called", () => {
    expect(app.whenReady).toHaveBeenCalled();
  });

  test("BrowserWindow created with secure webPreferences", () => {
    const { BrowserWindow } = require("electron");
    expect(BrowserWindow).toHaveBeenCalled();
    const opts = BrowserWindow.mock.calls[0][0];
    expect(opts.webPreferences.contextIsolation).toBe(true);
    expect(opts.webPreferences.nodeIntegration).toBe(false);
    expect(opts.webPreferences.sandbox).toBe(true);
  });

  test("calc:add handler works", async () => {
    const handler = ipcMainHandlers.get("calc:add");
    expect(handler).toBeDefined();
    expect(await handler({}, 10, 5)).toBe(15);
  });

  test("calc:multiply handler works", async () => {
    const handler = ipcMainHandlers.get("calc:multiply");
    expect(await handler({}, 3, 7)).toBe(21);
  });

  test("calc:add rejects invalid input", async () => {
    const handler = ipcMainHandlers.get("calc:add");
    await expect(handler({}, "a", 1)).rejects.toThrow("numbers required");
  });

  test("config:read returns error for missing file", async () => {
    const handler = ipcMainHandlers.get("config:read");
    const result = await handler({}, "/nonexistent.json");
    expect(result).toHaveProperty("error");
  });
});
