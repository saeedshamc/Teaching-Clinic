// Standalone screenshot capture — run with: electron src/main/capture.js
const { app, BrowserWindow } = require("electron");
const path = require("path");
const fs = require("fs");

const url = process.argv[2] || "https://example.com";
const outPath = process.argv[3] || "screenshot.png";

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    show: false,
    webPreferences: {
      offscreen: true,
    },
  });

  await win.loadURL(url);

  // Wait for page to settle
  await new Promise(r => setTimeout(r, 2000));

  const image = await win.webContents.capturePage();
  fs.writeFileSync(outPath, image.toPNG());
  console.log(`Saved: ${outPath}`);

  app.quit();
});
