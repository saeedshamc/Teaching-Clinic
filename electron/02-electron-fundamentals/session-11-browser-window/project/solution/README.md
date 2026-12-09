# پاسخ پروژه جلسه ۱۱

همان ساختار `src/` این جلسه را دنبال کنید. نکات کلیدی:

## main.js — Multi-window
```js
const windows = new Map();

function createWindow(id, html, options = {}) {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
    ...options,
  });

  win.loadFile(html);
  windows.set(id, win);
  win.on("closed", () => windows.delete(id));
  return win;
}

// Modal
function createModal() {
  const modal = new BrowserWindow({
    parent: windows.get("main"),
    modal: true,
    width: 400,
    height: 300,
  });
  modal.loadFile("modal.html");
}
```

## IPC برای window controls
```js
ipcMain.handle("win-minimize", () => mainWindow.minimize());
ipcMain.handle("win-maximize", () => mainWindow.maximize());
ipcMain.handle("win-close", () => mainWindow.close());
```

## executeJavaScript
```js
ipcMain.handle("exec-js", async (event, code) => {
  return await mainWindow.webContents.executeJavaScript(code);
});
```
