// Thin IPC handlers with validation.
// ipcMain and expenses are injected so tests can pass mocks/instances
// (avoids dual CJS/ESM module instances in Vitest).

// Validation schemas (simple, no external deps)
const validators = {
  "expenses:add": (input) => {
    if (typeof input !== "object" || input === null) throw new Error("invalid input");
    return {
      amount: Number(input.amount),
      category: String(input.category || ""),
      description: String(input.description || ""),
    };
  },
  "expenses:list": (input) => {
    if (typeof input !== "object" || input === null) return {};
    const out = {};
    if (input.category) out.category = String(input.category);
    if (input.minAmount) out.minAmount = Number(input.minAmount);
    if (input.maxAmount) out.maxAmount = Number(input.maxAmount);
    return out;
  },
  "expenses:delete": (id) => {
    if (typeof id !== "string") throw new Error("invalid id");
    return id;
  },
  "expenses:summary": (input) => {
    if (typeof input !== "object") return {};
    return {
      year: parseInt(input.year) || new Date().getFullYear(),
      month: parseInt(input.month) || new Date().getMonth(),
    };
  },
};

function registerHandlers(ipcMain, expenses) {
  ipcMain.handle("expenses:add", async (_e, input) => {
    const v = validators["expenses:add"](input);
    return expenses.add(v.amount, v.category, v.description);
  });

  ipcMain.handle("expenses:list", async (_e, input) => {
    const v = validators["expenses:list"](input);
    return expenses.list(v);
  });

  ipcMain.handle("expenses:delete", async (_e, id) => {
    const v = validators["expenses:delete"](id);
    return expenses.remove(v);
  });

  ipcMain.handle("expenses:total", async (_e, input) => {
    const v = validators["expenses:list"](input);
    return expenses.total(v);
  });

  ipcMain.handle("expenses:byCategory", async (_e, input) => {
    const v = validators["expenses:list"](input);
    return expenses.byCategory(v);
  });

  ipcMain.handle("expenses:monthlySummary", async (_e, input) => {
    const v = validators["expenses:summary"](input);
    return expenses.monthlySummary(v.year, v.month);
  });

  ipcMain.handle("expenses:categories", () => expenses.CATEGORIES);
}

module.exports = { registerHandlers, validators };
