const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const express = require("express");
const Database = require("better-sqlite3");
const WebSocket = require("ws");

let db, win, server, wss, serverPort;

function initDb() {
  const dbPath = path.join(app.getPath("userData"), "tasks.db");
  db = new Database(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      done INTEGER DEFAULT 0,
      priority INTEGER DEFAULT 0,
      sync_status TEXT DEFAULT 'synced',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

function createServer() {
  const app = express();
  app.use(express.json());

  app.get("/api/tasks", (req, res) => {
    res.json(db.prepare("SELECT * FROM tasks ORDER BY priority DESC, created_at DESC").all());
  });

  app.post("/api/tasks", (req, res) => {
    const result = db.prepare("INSERT INTO tasks (title, priority) VALUES (?, ?)").run(req.body.title, req.body.priority || 0);
    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(result.lastInsertRowid);
    broadcast({ type: "task:added", task });
    res.status(201).json(task);
  });

  app.put("/api/tasks/:id", (req, res) => {
    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(req.params.id);
    if (!task) return res.status(404).json({ error: "Not found" });
    db.prepare("UPDATE tasks SET title=?, done=?, priority=?, updated_at=CURRENT_TIMESTAMP WHERE id=?")
      .run(req.body.title ?? task.title, req.body.done ?? task.done, req.body.priority ?? task.priority, req.params.id);
    const updated = db.prepare("SELECT * FROM tasks WHERE id = ?").get(req.params.id);
    broadcast({ type: "task:updated", task: updated });
    res.json(updated);
  });

  app.delete("/api/tasks/:id", (req, res) => {
    db.prepare("DELETE FROM tasks WHERE id = ?").run(req.params.id);
    broadcast({ type: "task:deleted", id: parseInt(req.params.id) });
    res.json({ deleted: true });
  });

  return app;
}

function broadcast(msg) {
  if (wss) {
    const data = JSON.stringify(msg);
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) client.send(data);
    });
  }
  win?.webContents.send("ws:message", msg);
}

app.whenReady().then(() => {
  initDb();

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

  // Express server
  server = createServer();
  server.listen(0, "127.0.0.1", () => {
    serverPort = server.address().port;
    console.log(`API: http://127.0.0.1:${serverPort}`);
  });

  // WebSocket server
  wss = new WebSocket.Server({ server });
  wss.on("connection", (ws) => {
    console.log("[ws] Client connected");
    ws.on("message", (data) => {
      try {
        const msg = JSON.parse(data.toString());
        broadcast(msg);
      } catch {}
    });
    ws.on("close", () => console.log("[ws] Client disconnected"));
  });
});

app.on("window-all-closed", () => {
  server?.close();
  wss?.close();
  db?.close();
  process.platform !== "darwin" && app.quit();
});

// IPC handlers
ipcMain.handle("tasks:list", () => db.prepare("SELECT * FROM tasks ORDER BY priority DESC, created_at DESC").all());
ipcMain.handle("tasks:add", (e, title, priority = 0) => {
  const result = db.prepare("INSERT INTO tasks (title, priority) VALUES (?, ?)").run(title, priority);
  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(result.lastInsertRowid);
  broadcast({ type: "task:added", task });
  return task;
});
ipcMain.handle("tasks:toggle", (e, id) => {
  db.prepare("UPDATE tasks SET done = 1 - done, updated_at=CURRENT_TIMESTAMP WHERE id = ?").run(id);
  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
  broadcast({ type: "task:updated", task });
  return task;
});
ipcMain.handle("tasks:delete", (e, id) => {
  db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
  broadcast({ type: "task:deleted", id });
  return "deleted";
});
ipcMain.handle("server:port", () => serverPort);
