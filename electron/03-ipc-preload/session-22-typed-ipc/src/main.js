const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { Channels } = require("./shared/ipc-contract");
const { validateUser, validateId } = require("./shared/validation");

const users = new Map();
let nextId = 1;

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 800, height: 600,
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

ipcMain.handle(Channels.USER_LIST, () => [...users.values()]);

ipcMain.handle(Channels.USER_GET, (e, id) => {
  validateId(id);
  return users.get(id) || null;
});

ipcMain.handle(Channels.USER_SAVE, (e, data) => {
  const clean = validateUser(data);
  const id = data.id ? validateId(data.id) : nextId++;
  const user = { id, ...clean };
  users.set(id, user);
  return user;
});

ipcMain.handle(Channels.USER_DELETE, (e, id) => {
  validateId(id);
  return users.delete(id);
});
