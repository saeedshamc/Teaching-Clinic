const { app, BrowserWindow, ipcMain, safeStorage, dialog, shell } = require("electron");
const path = require("path");
const fs = require("fs");
const Store = require("electron-store");

const store = new Store();
const NOTES_DIR = path.join(app.getPath("userData"), "notes");

// Ensure notes dir exists
if (!fs.existsSync(NOTES_DIR)) fs.mkdirSync(NOTES_DIR, { recursive: true });

// ============ Note Service ============
class NoteService {
  constructor() {
    this.index = store.get("notesIndex", []);
  }

  saveIndex() {
    store.set("notesIndex", this.index);
  }

  list() {
    return this.index.sort((a, b) => b.updatedAt - a.updatedAt);
  }

  get(id) {
    const filePath = path.join(NOTES_DIR, `${id}.json`);
    if (!fs.existsSync(filePath)) return null;
    try {
      const raw = fs.readFileSync(filePath, "utf8");
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  create(data) {
    const id = Date.now().toString(36);
    const note = {
      id,
      title: data.title || "Untitled",
      content: data.content || "",
      tags: data.tags || [],
      encrypted: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    this.index.push({
      id, title: note.title, tags: note.tags,
      createdAt: note.createdAt, updatedAt: note.updatedAt,
      encrypted: false,
    });
    this.saveIndex();
    this.writeNote(note);
    return note;
  }

  update(id, data) {
    const note = this.get(id);
    if (!note) return null;

    if (data.title !== undefined) note.title = data.title;
    if (data.content !== undefined) note.content = data.content;
    if (data.tags !== undefined) note.tags = data.tags;
    note.updatedAt = Date.now();

    this.writeNote(note);

    // Update index
    const idx = this.index.find(n => n.id === id);
    if (idx) {
      idx.title = note.title;
      idx.tags = note.tags;
      idx.updatedAt = note.updatedAt;
      this.saveIndex();
    }
    return note;
  }

  delete(id) {
    const filePath = path.join(NOTES_DIR, `${id}.json`);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    this.index = this.index.filter(n => n.id !== id);
    this.saveIndex();
    return true;
  }

  search(query) {
    const q = query.toLowerCase();
    return this.index.filter(n =>
      n.title.toLowerCase().includes(q) ||
      n.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  writeNote(note) {
    const filePath = path.join(NOTES_DIR, `${note.id}.json`);
    let content = JSON.stringify(note, null, 2);

    // Encrypt if safeStorage available and note is marked encrypted
    if (note.encrypted && safeStorage.isEncryptionAvailable()) {
      const encrypted = safeStorage.encryptString(content);
      fs.writeFileSync(filePath, encrypted);
      return;
    }
    fs.writeFileSync(filePath, content);
  }

  readNote(filePath) {
    const raw = fs.readFileSync(filePath);
    // Try decrypt first
    if (safeStorage.isEncryptionAvailable()) {
      try {
        const decrypted = safeStorage.decryptString(raw);
        return JSON.parse(decrypted);
      } catch {}
    }
    return JSON.parse(raw.toString("utf8"));
  }

  exportAll() {
    const notes = this.index.map(n => this.get(n.id)).filter(Boolean);
    return JSON.stringify({ exportedAt: Date.now(), notes }, null, 2);
  }

  importAll(jsonStr) {
    try {
      const data = JSON.parse(jsonStr);
      if (!data.notes || !Array.isArray(data.notes)) return { ok: false, error: "Invalid format" };
      data.notes.forEach(note => {
        this.index.push({
          id: note.id, title: note.title, tags: note.tags || [],
          createdAt: note.createdAt, updatedAt: note.updatedAt,
          encrypted: note.encrypted || false,
        });
        this.writeNote(note);
      });
      this.saveIndex();
      return { ok: true, count: data.notes.length };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }
}

const notesService = new NoteService();

// ============ App ============
let mainWindow;

app.whenReady().then(() => {
  mainWindow = new BrowserWindow({
    width: 1000, height: 700,
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  mainWindow.loadFile(path.join(__dirname, "..", "renderer", "index.html"));
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// ============ IPC Handlers ============
ipcMain.handle("notes:list", () => notesService.list());
ipcMain.handle("notes:get", (_, id) => notesService.get(id));
ipcMain.handle("notes:create", (_, data) => notesService.create(data));
ipcMain.handle("notes:update", (_, id, data) => notesService.update(id, data));
ipcMain.handle("notes:delete", (_, id) => notesService.delete(id));
ipcMain.handle("notes:search", (_, query) => notesService.search(query));
ipcMain.handle("notes:export", () => notesService.exportAll());
ipcMain.handle("notes:import", (_, json) => notesService.importAll(json));

ipcMain.handle("notes:export-file", async () => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: "notes-export.json",
    filters: [{ name: "JSON", extensions: ["json"] }],
  });
  if (!result.canceled) {
    fs.writeFileSync(result.filePath, notesService.exportAll());
    return { ok: true, path: result.filePath };
  }
  return { ok: false };
});

ipcMain.handle("notes:import-file", async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ["openFile"],
    filters: [{ name: "JSON", extensions: ["json"] }],
  });
  if (!result.canceled && result.filePaths[0]) {
    const content = fs.readFileSync(result.filePaths[0], "utf8");
    return notesService.importAll(content);
  }
  return { ok: false };
});

ipcMain.handle("notes:open-folder", () => {
  shell.openPath(NOTES_DIR);
});
