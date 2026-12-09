const { app, BrowserWindow, ipcMain, nativeTheme } = require("electron");
const path = require("path");
const fs = require("fs");

const PREF_FILE = path.join(app.getPath("userData"), "prefs.json");
let prefs = { theme: "system", accent: "#89b4fa" };

function loadPrefs() {
  try { prefs = { ...prefs, ...JSON.parse(fs.readFileSync(PREF_FILE, "utf8")) }; }
  catch {}
}
function savePrefs() {
  fs.writeFileSync(PREF_FILE, JSON.stringify(prefs, null, 2));
}

app.whenReady().then(() => {
  loadPrefs();
  nativeTheme.themeSource = prefs.theme;

  const win = new BrowserWindow({
    width: 1000, height: 700,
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

// وقتی theme سیستم عوض می‌شود، به renderer اطلاع بده
nativeTheme.on("updated", () => {
  for (const win of BrowserWindow.getAllWindows()) {
    win.webContents.send("theme:updated", nativeTheme.shouldUseDarkColors);
  }
});

ipcMain.handle("theme:get", () => ({
  mode: prefs.theme,
  isDark: nativeTheme.shouldUseDarkColors,
  accent: prefs.accent,
}));
ipcMain.handle("theme:set", (e, mode) => {
  if (!["system", "light", "dark"].includes(mode)) throw new Error("invalid mode");
  prefs.theme = mode;
  nativeTheme.themeSource = mode;
  savePrefs();
  return { ok: true };
});
ipcMain.handle("accent:set", (e, color) => {
  if (!/^#[0-9a-fA-F]{6}$/.test(color)) throw new Error("invalid color");
  prefs.accent = color;
  savePrefs();
  return { ok: true };
});
