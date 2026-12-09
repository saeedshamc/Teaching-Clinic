const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const Store = require("electron-store");

const store = new Store({
  name: "app-settings",
  defaults: {
    theme: "dark",
    fontSize: 14,
    notifications: true,
    language: "fa",
    sidebarWidth: 250,
  },
  schema: {
    theme: { type: "string", enum: ["light", "dark", "system"] },
    fontSize: { type: "number", minimum: 8, maximum: 32 },
    notifications: { type: "boolean" },
    language: { type: "string", enum: ["fa", "en"] },
    sidebarWidth: { type: "number", minimum: 150, maximum: 500 },
  },
});

let win;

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
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

// Store events
store.onDidChange("theme", (newVal) => {
  win?.webContents.send("settings:changed", { key: "theme", value: newVal });
});
store.onDidChange("fontSize", (newVal) => {
  win?.webContents.send("settings:changed", { key: "fontSize", value: newVal });
});

// IPC handlers
ipcMain.handle("store:get", (e, key) => store.get(key));
ipcMain.handle("store:get-all", () => store.store);
ipcMain.handle("store:set", (e, key, value) => {
  store.set(key, value);
  return store.get(key);
});
ipcMain.handle("store:delete", (e, key) => { store.delete(key); return "deleted"; });
ipcMain.handle("store:reset", () => { store.clear(); return "reset"; });
