const { app, BrowserWindow } = require("electron");
const path = require("path");
const { SECURE_WEB_PREFERENCES } = require("./secure-window");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 800, height: 600,
    webPreferences: {
      ...SECURE_WEB_PREFERENCES,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  // Prevent navigation to external URLs
  win.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith("file://")) {
      e.preventDefault();
      console.log("Blocked navigation to:", url);
    }
  });

  // Prevent new windows — open externally instead
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) {
      require("electron").shell.openExternal(url);
    }
    return { action: "deny" };
  });

  win.loadFile("index.html");
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});
