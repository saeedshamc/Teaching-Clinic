const { app, BrowserWindow, ipcMain, net } = require("electron");
const path = require("path");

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
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

// net.fetch در main — بدون CORS
ipcMain.handle("net:get", async (e, url) => {
  try {
    const res = await net.fetch(url);
    const data = await res.json();
    return { ok: true, status: res.status, data };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle("net:post", async (e, url, body) => {
  try {
    const res = await net.fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return { ok: true, status: res.status, data };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

// نمونه API عمومی برای تست
ipcMain.handle("demo:joke", async () => {
  const res = await net.fetch("https://official-joke-api.appspot.com/random_joke");
  return res.json();
});
