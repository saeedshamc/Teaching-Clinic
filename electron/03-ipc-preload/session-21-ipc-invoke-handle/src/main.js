const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 700, height: 550,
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

// Calculator API
ipcMain.handle("calc:add", (e, a, b) => {
  validateNums(a, b);
  return a + b;
});
ipcMain.handle("calc:subtract", (e, a, b) => {
  validateNums(a, b);
  return a - b;
});
ipcMain.handle("calc:multiply", (e, a, b) => {
  validateNums(a, b);
  return a * b;
});
ipcMain.handle("calc:divide", (e, a, b) => {
  validateNums(a, b);
  if (b === 0) throw new Error("Division by zero");
  return a / b;
});
ipcMain.handle("calc:power", (e, a, b) => {
  validateNums(a, b);
  return Math.pow(a, b);
});
ipcMain.handle("calc:sqrt", (e, a) => {
  if (typeof a !== "number" || a < 0) throw new Error("sqrt needs non-negative number");
  return Math.sqrt(a);
});

function validateNums(...nums) {
  for (const n of nums) {
    if (typeof n !== "number" || !isFinite(n)) {
      throw new Error("Invalid number");
    }
  }
}

// Async operation با تأخیر
ipcMain.handle("calc:slow", async (e, a, b) => {
  await new Promise(r => setTimeout(r, 2000));
  return a + b;
});
