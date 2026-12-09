const { app, BrowserWindow, Menu, MenuItem, ipcMain } = require("electron");
const path = require("path");

let win;
let windowCount = 0;

function createWindow() {
  windowCount++;
  const w = new BrowserWindow({
    width: 900, height: 650,
    title: `Window ${windowCount}`,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  w.loadFile("index.html");
  w.on("closed", () => {
    if (BrowserWindow.getAllWindows().length === 0) app.quit();
  });
  return w;
}

function buildMenu() {
  const template = [
    {
      label: "File",
      submenu: [
        { label: "New Window", accelerator: "CmdOrCtrl+N", click: () => createWindow() },
        { type: "separator" },
        { label: "Save", accelerator: "CmdOrCtrl+S", click: () => win?.webContents.send("menu:save") },
        { type: "separator" },
        { label: "Quit", accelerator: "CmdOrCtrl+Q", click: () => app.quit() },
      ],
    },
    {
      label: "Edit",
      submenu: [
        { role: "undo" }, { role: "redo" },
        { type: "separator" },
        { role: "cut" }, { role: "copy" }, { role: "paste" }, { role: "selectAll" },
      ],
    },
    {
      label: "View",
      submenu: [
        { role: "reload" }, { role: "forceReload" },
        { type: "separator" },
        { role: "resetZoom" }, { role: "zoomIn" }, { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" },
        { label: "Toggle DevTools", accelerator: "F12", click: () => win?.webContents.toggleDevTools() },
      ],
    },
    {
      label: "Window",
      submenu: [
        { label: "Minimize", role: "minimize" },
        { label: "Close", role: "close" },
      ],
    },
  ];

  // macOS: application menu
  if (process.platform === "darwin") {
    template.unshift({
      label: app.name,
      submenu: [
        { role: "about" }, { type: "separator" },
        { role: "services" }, { type: "separator" },
        { role: "hide" }, { role: "hideOthers" }, { role: "unhide" },
        { type: "separator" }, { role: "quit" },
      ],
    });
  }

  return Menu.buildFromTemplate(template);
}

app.whenReady().then(() => {
  win = createWindow();
  Menu.setApplicationMenu(buildMenu());
});

app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

ipcMain.handle("menu:refresh", () => {
  Menu.setApplicationMenu(buildMenu());
  return "refreshed";
});
