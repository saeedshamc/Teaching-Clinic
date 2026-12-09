const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const native = require("./index.js");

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
  win.webContents.openDevTools();
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

ipcMain.handle("native:hello", () => native.hello());
ipcMain.handle("native:add", (e, a, b) => native.add(a, b));
ipcMain.handle("native:fib", (e, n) => {
  const start = Date.now();
  const result = native.fibonacci(n);
  return { result, duration: Date.now() - start };
});
ipcMain.handle("native:square", (e, x) => native.square(x));
