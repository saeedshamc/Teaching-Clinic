const { app, BrowserWindow, ipcMain, net } = require("electron");
const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");

let db, win;
const API_URL = "https://jsonplaceholder.typicode.com"; // sample API
const isOnline = () => net.isOnline();

function initDb() {
  const dbPath = path.join(app.getPath("userData"), "notes.db");
  db = new Database(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      body TEXT,
      sync_status TEXT DEFAULT 'synced',
      remote_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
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
  win.webContents.openDevTools();

  // Sync every 30 seconds
  setInterval(syncNotes, 30000);
});
app.on("window-all-closed", () => { db?.close(); process.platform !== "darwin" && app.quit(); });

// Local CRUD
ipcMain.handle("notes:list", () => {
  return db.prepare("SELECT * FROM notes ORDER BY updated_at DESC").all();
});

ipcMain.handle("notes:add", (e, note) => {
  const result = db.prepare(
    "INSERT INTO notes (title, body, sync_status) VALUES (?, ?, 'pending')"
  ).run(note.title, note.body);
  return { id: result.lastInsertRowid, sync_status: "pending" };
});

ipcMain.handle("notes:update", (e, id, updates) => {
  const fields = Object.keys(updates).filter(k => ["title", "body"].includes(k));
  if (fields.length === 0) return "no changes";
  const setClause = fields.map(f => `${f} = ?`).join(", ");
  const values = fields.map(f => updates[f]);
  values.push(id);
  db.prepare(`UPDATE notes SET ${setClause}, sync_status='pending', updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(...values);
  return "updated";
});

ipcMain.handle("notes:delete", (e, id) => {
  db.prepare("DELETE FROM notes WHERE id = ?").run(id);
  return "deleted";
});

// Sync with remote API
async function syncNotes() {
  if (!isOnline()) return;

  const pending = db.prepare("SELECT * FROM notes WHERE sync_status = 'pending'").all();
  for (const note of pending) {
    try {
      // در real app: POST به server
      // برای demo: simulate sync
      db.prepare("UPDATE notes SET sync_status='synced', updated_at=CURRENT_TIMESTAMP WHERE id=?").run(note.id);
    } catch (e) {
      console.error("Sync failed for note", note.id, e.message);
    }
  }

  // Pull from remote (sample)
  try {
    const res = await net.fetch(`${API_URL}/posts?_limit=5`);
    const posts = await res.json();
    for (const post of posts) {
      const exists = db.prepare("SELECT id FROM notes WHERE remote_id = ?").get(post.id);
      if (!exists) {
        db.prepare(
          "INSERT INTO notes (title, body, sync_status, remote_id) VALUES (?, ?, 'synced', ?)"
        ).run(post.title, post.body, post.id);
      }
    }
  } catch (e) {
    console.log("Remote fetch failed:", e.message);
  }

  win?.webContents.send("notes:synced", { pending: pending.length });
}

ipcMain.handle("notes:sync", () => { syncNotes(); return "syncing"; });
ipcMain.handle("notes:online", () => isOnline());
