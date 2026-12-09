// جلسه ۱۶ — Session، Partition و چند پنجره
const { app, BrowserWindow, ipcMain, session } = require("electron");
const path = require("path");

const windows = new Map();
let counter = 0;

function createWindow(partition = "persist:default") {
  const id = ++counter;
  const win = new BrowserWindow({
    width: 800, height: 600,
    title: `Window ${id} (${partition})`,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      partition,
    },
  });
  win.loadFile("index.html", { query: { id: String(id), partition } });
  windows.set(id, win);
  win.on("closed", () => windows.delete(id));
  return win;
}

function broadcast(channel, data) {
  for (const win of BrowserWindow.getAllWindows()) {
    win.webContents.send(channel, data);
  }
}

app.whenReady().then(() => {
  createWindow();
  createWindow("persist:work"); // partition جدا
});

app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

ipcMain.handle("create-window", (e, partition) => createWindow(partition || "persist:default").id);
ipcMain.handle("close-window", (e, id) => windows.get(id)?.close());
ipcMain.handle("list-windows", () =>
  [...windows.entries()].map(([id, w]) => ({ id, title: w.getTitle() })));
ipcMain.handle("broadcast", (e, channel, data) => { broadcast(channel, data); return "sent"; });
ipcMain.handle("get-partition-info", (e, partitionName) => {
  const s = session.fromPartition(partitionName || "persist:default");
  return { partition: partitionName, isDefault: s === session.defaultSession };
});
