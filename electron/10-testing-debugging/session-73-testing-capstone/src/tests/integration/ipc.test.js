import { describe, it, expect, beforeEach } from "vitest";
import { registerHandlers } from "../../src/main/services/ipc-handlers.js";
import expenses from "../../src/main/services/expenses.js";

// Dependency injection: pass a fake ipcMain instead of mocking electron.
const ipcMain = {
  handlers: new Map(),
  handle(channel, fn) { this.handlers.set(channel, fn); },
};

describe("IPC handlers", () => {
  beforeEach(() => {
    expenses.clear();
    ipcMain.handlers.clear();
    registerHandlers(ipcMain, expenses);
  });

  it("expenses:add creates expense", async () => {
    const handler = ipcMain.handlers.get("expenses:add");
    const result = await handler({}, { amount: 25, category: "food", description: "Lunch" });
    expect(result.amount).toBe(25);
    expect(result.category).toBe("food");
  });

  it("expenses:add validates input", async () => {
    const handler = ipcMain.handlers.get("expenses:add");
    await expect(handler({}, { amount: -5, category: "food" })).rejects.toThrow("positive");
    await expect(handler({}, { amount: 10, category: "invalid" })).rejects.toThrow("invalid category");
  });

  it("expenses:list returns filtered", async () => {
    const add = ipcMain.handlers.get("expenses:add");
    await add({}, { amount: 10, category: "food" });
    await add({}, { amount: 20, category: "transport" });
    const list = ipcMain.handlers.get("expenses:list");
    const food = await list({}, { category: "food" });
    expect(food).toHaveLength(1);
  });

  it("expenses:delete removes", async () => {
    const add = ipcMain.handlers.get("expenses:add");
    const del = ipcMain.handlers.get("expenses:delete");
    const e = await add({}, { amount: 10, category: "food" });
    expect(await del({}, e.id)).toBe(true);
  });

  it("expenses:total calculates", async () => {
    const add = ipcMain.handlers.get("expenses:add");
    const total = ipcMain.handlers.get("expenses:total");
    await add({}, { amount: 10, category: "food" });
    await add({}, { amount: 20, category: "transport" });
    expect(await total({}, {})).toBe(30);
  });

  it("expenses:categories returns list", async () => {
    const cats = ipcMain.handlers.get("expenses:categories");
    const result = await cats({}, {});
    expect(result).toContain("food");
    expect(result).toContain("transport");
  });
});
