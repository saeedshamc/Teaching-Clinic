const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const Database = require("better-sqlite3");

let db;
let win;

function initDb() {
  const dbPath = path.join(app.getPath("userData"), "contacts.db");
  db = new Database(dbPath);
  db.pragma("journal_mode = WAL");

  db.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed
  const count = db.prepare("SELECT COUNT(*) as c FROM contacts").get().c;
  if (count === 0) {
    const insert = db.prepare("INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)");
    db.transaction(() => {
      insert.run("Ali Rezaei", "ali@test.com", "09120000001");
      insert.run("Sara Ahmadi", "sara@test.com", "09120000002");
      insert.run("Reza Karimi", "reza@test.com", "09120000003");
    })();
  }
}

app.whenReady().then(() => {
  initDb();
  win = new BrowserWindow({
    width: 900, height: 650,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadFile("index.html");
});
app.on("window-all-closed", () => { db?.close(); process.platform !== "darwin" && app.quit(); });

// Prepared statements
const stmts = {};
function getStmts() {
  if (!stmts.list) {
    stmts.list = db.prepare("SELECT * FROM contacts ORDER BY created_at DESC");
    stmts.get = db.prepare("SELECT * FROM contacts WHERE id = ?");
    stmts.insert = db.prepare("INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)");
    stmts.update = db.prepare("UPDATE contacts SET name=?, email=?, phone=? WHERE id=?");
    stmts.delete = db.prepare("DELETE FROM contacts WHERE id = ?");
    stmts.search = db.prepare("SELECT * FROM contacts WHERE name LIKE ? OR email LIKE ? ORDER BY name");
  }
  return stmts;
}

ipcMain.handle("db:list", () => getStmts().list.all());
ipcMain.handle("db:get", (e, id) => getStmts().get.get(id));
ipcMain.handle("db:insert", (e, contact) => {
  const { name, email, phone } = contact;
  const result = getStmts().insert.run(name, email, phone);
  return { id: result.lastInsertRowid };
});
ipcMain.handle("db:update", (e, contact) => {
  getStmts().update.run(contact.name, contact.email, contact.phone, contact.id);
  return "updated";
});
ipcMain.handle("db:delete", (e, id) => {
  getStmts().delete.run(id);
  return "deleted";
});
ipcMain.handle("db:search", (e, query) => {
  const q = `%${query}%`;
  return getStmts().search.all(q, q);
});
ipcMain.handle("db:count", () => db.prepare("SELECT COUNT(*) as c FROM contacts").get().c);
