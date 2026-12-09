const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { z } = require("zod");

let win;
const auditLog = [];

// ---------- Rate limiter ----------
class RateLimiter {
  constructor(maxPerWindow, windowMs) {
    this.max = maxPerWindow;
    this.window = windowMs;
    this.hits = new Map();
  }
  check(key) {
    const now = Date.now();
    const arr = (this.hits.get(key) || []).filter(t => now - t < this.window);
    if (arr.length >= this.max) return false;
    arr.push(now);
    this.hits.set(key, arr);
    return true;
  }
}
const limiter = new RateLimiter(200, 60000); // 200 IPC calls/min per channel

// ---------- Audit ----------
function audit(channel, ok, error) {
  auditLog.push({
    ts: new Date().toISOString(),
    channel,
    ok,
    error: error?.message || null,
  });
  if (auditLog.length > 500) auditLog.shift();
}

// ---------- Zod schemas ----------
const NoteSchema = z.object({
  title: z.string().min(1).max(200),
  tags: z.array(z.string().max(50)).max(10).optional().default([]),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});

const FilePathSchema = z.string()
  .min(1).max(500)
  .refine(p => !p.includes(".."), "path traversal not allowed")
  .refine(p => !p.startsWith("\\\\") && !p.startsWith("//"), "UNC paths not allowed");

const notes = new Map();
let seq = 1;

app.whenReady().then(() => {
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
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});

// ---------- IPC with validation + rate limiting + audit ----------
function safeHandle(channel, schema, handler) {
  ipcMain.handle(channel, async (e, input) => {
    if (!limiter.check(channel)) {
      audit(channel, false, new Error("rate limit"));
      throw new Error("rate limit exceeded");
    }
    try {
      const parsed = schema.safeParse(input);
      if (!parsed.success) {
        throw new Error(`validation: ${parsed.error.issues[0]?.message || "invalid input"}`);
      }
      const result = await handler(e, parsed.data);
      audit(channel, true);
      return result;
    } catch (err) {
      audit(channel, false, err);
      throw err;
    }
  });
}

safeHandle("notes:add", NoteSchema, (_e, data) => {
  const note = { id: `n${seq++}`, ...data, createdAt: Date.now() };
  notes.set(note.id, note);
  return note;
});

safeHandle("notes:list", z.undefined(), () => [...notes.values()]);

safeHandle("notes:delete", z.string().min(1).max(50), (_e, id) => notes.delete(id));

safeHandle("file:check", FilePathSchema, async (_e, filePath) => {
  const fs = require("fs");
  try {
    const stat = await fs.promises.stat(filePath);
    return { exists: true, size: stat.size, isFile: stat.isFile() };
  } catch {
    return { exists: false };
  }
});

ipcMain.handle("audit:list", () => auditLog.slice(-50));
