const { app, BrowserWindow, ipcMain, safeStorage } = require("electron");
const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");
const Store = require("electron-store");

let db, store, win;

function initStorage() {
  // SQLite برای transactions
  const dbPath = path.join(app.getPath("userData"), "finance.db");
  db = new Database(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT,
      description TEXT,
      date TEXT DEFAULT (date('now')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // electron-store برای budgets و settings
  store = new Store({
    name: "finance-settings",
    defaults: {
      currency: "IRR",
      monthlyBudget: 0,
      categories: ["food", "transport", "entertainment", "bills", "other"],
    },
  });
}

app.whenReady().then(() => {
  initStorage();
  win = new BrowserWindow({
    width: 1000, height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("index.html");
  win.webContents.openDevTools();
});
app.on("window-all-closed", () => { db?.close(); process.platform !== "darwin" && app.quit(); });

// Transactions
ipcMain.handle("tx:list", (e, filters = {}) => {
  let sql = "SELECT * FROM transactions WHERE 1=1";
  const params = [];
  if (filters.type) { sql += " AND type = ?"; params.push(filters.type); }
  if (filters.category) { sql += " AND category = ?"; params.push(filters.category); }
  if (filters.from) { sql += " AND date >= ?"; params.push(filters.from); }
  if (filters.to) { sql += " AND date <= ?"; params.push(filters.to); }
  sql += " ORDER BY date DESC, created_at DESC";
  return db.prepare(sql).all(...params);
});

ipcMain.handle("tx:add", (e, tx) => {
  const result = db.prepare(
    "INSERT INTO transactions (type, amount, category, description, date) VALUES (?, ?, ?, ?, ?)"
  ).run(tx.type, tx.amount, tx.category, tx.description, tx.date || new Date().toISOString().split("T")[0]);
  return { id: result.lastInsertRowid };
});

ipcMain.handle("tx:delete", (e, id) => {
  db.prepare("DELETE FROM transactions WHERE id = ?").run(id);
  return "deleted";
});

ipcMain.handle("tx:summary", () => {
  const income = db.prepare("SELECT COALESCE(SUM(amount),0) as total FROM transactions WHERE type='income'").get().total;
  const expense = db.prepare("SELECT COALESCE(SUM(amount),0) as total FROM transactions WHERE type='expense'").get().total;
  const byCategory = db.prepare("SELECT category, SUM(amount) as total FROM transactions WHERE type='expense' GROUP BY category").all();
  return { income, expense, balance: income - expense, byCategory };
});

// Settings
ipcMain.handle("settings:get", (e, key) => key ? store.get(key) : store.store);
ipcMain.handle("settings:set", (e, key, value) => { store.set(key, value); return store.get(key); });

// Export
ipcMain.handle("export:json", async () => {
  const data = {
    transactions: db.prepare("SELECT * FROM transactions").all(),
    settings: store.store,
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
});
