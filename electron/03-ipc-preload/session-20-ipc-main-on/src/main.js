const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

const submissions = [];

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 750, height: 600,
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

// ipcMain.on با validation کامل
ipcMain.on("contact:submit", (event, data) => {
  // ۱. اعتبارسنجی مبدأ
  const frameUrl = event.senderFrame?.url || "";
  if (!frameUrl.includes("index.html")) {
    console.warn("Rejected IPC from:", frameUrl);
    event.sender.send("contact:result", { ok: false, error: "unauthorized origin" });
    return;
  }
  // ۲. اعتبارسنجی داده
  if (!data || typeof data.name !== "string" || !data.name.trim() ||
      typeof data.email !== "string" || !data.email.includes("@")) {
    event.sender.send("contact:result", { ok: false, error: "invalid data" });
    return;
  }
  // ۳. پردازش
  const entry = { id: Date.now(), ...data, ts: Date.now(), origin: frameUrl };
  submissions.push(entry);
  console.log("[contact]", entry);
  event.sender.send("contact:result", { ok: true, id: entry.id });
});

ipcMain.on("contact:list", (event) => {
  event.sender.send("contact:list-response", submissions);
});

// once — فقط یک بار
ipcMain.once("app:init", (event) => {
  console.log("[init] First init from:", event.sender.id);
  event.sender.send("app:init-done", { ts: Date.now() });
});
