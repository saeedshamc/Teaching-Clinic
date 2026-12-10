const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

let mainWindow;

app.whenReady().then(() => {
  // Hidden window for offscreen rendering
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    show: false,  // hidden — offscreen
    webPreferences: {
      offscreen: true,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, "..", "preload", "index.js"),
    },
  });

  mainWindow.loadFile(path.join(__dirname, "..", "renderer", "index.html"));

  // Capture screenshot after load
  mainWindow.webContents.on("did-finish-load", async () => {
    setTimeout(async () => {
      const image = await mainWindow.webContents.capturePage();
      const png = image.toPNG();
      const outPath = path.join(__dirname, "..", "screenshot.png");
      fs.writeFileSync(outPath, png);
      console.log(`Screenshot saved: ${outPath}`);
    }, 1000);
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// IPC: capture on demand
ipcMain.handle("capture:screenshot", async () => {
  const image = await mainWindow.webContents.capturePage();
  return image.toDataURL();
});

// IPC: print to PDF
ipcMain.handle("capture:pdf", async () => {
  const pdf = await mainWindow.webContents.printToPDF({
    pageSize: "A4",
    printBackground: true,
  });
  const outPath = path.join(__dirname, "..", "output.pdf");
  fs.writeFileSync(outPath, pdf);
  return outPath;
});
