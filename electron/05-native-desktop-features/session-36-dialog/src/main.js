const { app, BrowserWindow, dialog, ipcMain, shell } = require("electron");
const path = require("path");
const fs = require("fs");

let win;

app.whenReady().then(() => {
  win = new BrowserWindow({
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

// Message box
ipcMain.handle("dialog:alert", async (e, opts) => {
  await dialog.showMessageBox(win, {
    type: opts.type || "info",
    title: opts.title || "Info",
    message: opts.message,
    buttons: opts.buttons || ["OK"],
  });
  return "ok";
});

ipcMain.handle("dialog:confirm", async (e, message) => {
  const { response } = await dialog.showMessageBox(win, {
    type: "question",
    title: "Confirm",
    message,
    buttons: ["Yes", "No"],
    defaultId: 0,
    cancelId: 1,
  });
  return response === 0;
});

// Open file
ipcMain.handle("dialog:open", async (e, opts = {}) => {
  const { canceled, filePaths } = await dialog.showOpenDialog(win, {
    title: opts.title || "Open File",
    properties: opts.multi ? ["openFile", "multiSelections"] : ["openFile"],
    filters: opts.filters || [{ name: "All Files", extensions: ["*"] }],
    defaultPath: opts.defaultPath || app.getPath("documents"),
  });
  return canceled ? null : filePaths;
});

// Save file
ipcMain.handle("dialog:save", async (e, opts = {}) => {
  const { canceled, filePath } = await dialog.showSaveDialog(win, {
    title: opts.title || "Save File",
    defaultPath: opts.defaultPath || "untitled.txt",
    filters: opts.filters || [{ name: "All Files", extensions: ["*"] }],
  });
  return canceled ? null : filePath;
});

// Read file content
ipcMain.handle("file:read", async (e, filePath) => {
  try {
    return fs.promises.readFile(filePath, "utf8");
  } catch (err) {
    dialog.showErrorBox("Read Error", err.message);
    throw err;
  }
});

// Write file content
ipcMain.handle("file:write", async (e, filePath, content) => {
  try {
    await fs.promises.writeFile(filePath, content, "utf8");
    return "saved";
  } catch (err) {
    dialog.showErrorBox("Write Error", err.message);
    throw err;
  }
});
