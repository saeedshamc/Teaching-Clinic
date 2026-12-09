const { app, BrowserWindow, ipcMain, safeStorage, dialog } = require("electron");
const path = require("path");
const fs = require("fs");

const DATA_FILE = path.join(app.getPath("userData"), "secrets.enc");
let win;

function loadSecrets() {
  if (!fs.existsSync(DATA_FILE)) return {};
  try {
    const encrypted = fs.readFileSync(DATA_FILE);
    if (!safeStorage.isEncryptionAvailable()) {
      throw new Error("Encryption not available");
    }
    const decrypted = safeStorage.decryptString(encrypted);
    return JSON.parse(decrypted);
  } catch (e) {
    console.error("Failed to load secrets:", e.message);
    return {};
  }
}

function saveSecrets(secrets) {
  if (!safeStorage.isEncryptionAvailable()) {
    throw new Error("Encryption not available on this platform");
  }
  const encrypted = safeStorage.encryptString(JSON.stringify(secrets));
  fs.writeFileSync(DATA_FILE, encrypted);
}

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

// Password manager API
ipcMain.handle("secrets:list", () => {
  const secrets = loadSecrets();
  // فقط نام‌ها را برگردان، نه مقادیر
  return Object.keys(secrets).map(name => ({ name, hasValue: !!secrets[name] }));
});

ipcMain.handle("secrets:get", (e, name) => {
  const secrets = loadSecrets();
  return secrets[name] || null;
});

ipcMain.handle("secrets:set", (e, name, value) => {
  const secrets = loadSecrets();
  secrets[name] = value;
  saveSecrets(secrets);
  return "saved";
});

ipcMain.handle("secrets:delete", (e, name) => {
  const secrets = loadSecrets();
  delete secrets[name];
  saveSecrets(secrets);
  return "deleted";
});

ipcMain.handle("secrets:export", async () => {
  const secrets = loadSecrets();
  const { canceled, filePath } = await dialog.showSaveDialog(win, {
    title: "Export Secrets",
    defaultPath: "secrets-backup.enc",
    filters: [{ name: "Encrypted", extensions: ["enc"] }],
  });
  if (!canceled && filePath) {
    fs.copyFileSync(DATA_FILE, filePath);
    return filePath;
  }
  return null;
});

ipcMain.handle("encryption:status", () => safeStorage.isEncryptionAvailable());
