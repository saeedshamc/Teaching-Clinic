import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tasks = [];
let nextId = 1;

function createWindow() {
  const win = new BrowserWindow({
    width: 900, height: 650,
    webPreferences: {
      preload: path.join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });
  if (process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    win.loadFile(path.join(__dirname, "../renderer/index.html"));
  }
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

ipcMain.handle("tasks:list", () => tasks);
ipcMain.handle("tasks:add", (e, title) => {
  const task = { id: nextId++, title, done: false };
  tasks.push(task);
  return task;
});
ipcMain.handle("tasks:toggle", (e, id) => {
  const t = tasks.find(t => t.id === id);
  if (t) t.done = !t.done;
  return t;
});
ipcMain.handle("tasks:delete", (e, id) => {
  const i = tasks.findIndex(t => t.id === id);
  if (i >= 0) tasks.splice(i, 1);
  return true;
});
