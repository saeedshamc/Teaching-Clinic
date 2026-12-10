const { app, BrowserWindow, Menu, ipcMain, nativeTheme } = require("electron");
const path = require("path");
const Store = require("electron-store");

const store = new Store();

// Load translations
const translations = {
  en: require("./locales/en.json"),
  fa: require("./locales/fa.json"),
};

function getLang() {
  return store.get("language", "en");
}

function t(key, params = {}) {
  const lang = getLang();
  const keys = key.split(".");
  let value = translations[lang];

  for (const k of keys) {
    value = value?.[k];
  }

  if (typeof value !== "string") return key;

  // Replace {param} placeholders
  return value.replace(/\{(\w+)\}/g, (_, p) => params[p] || `{${p}}`);
}

function buildMenu() {
  const template = [
    {
      label: t("menu.file"),
      submenu: [
        { label: t("actions.new"), accelerator: "CmdOrCtrl+N" },
        { label: t("actions.open"), accelerator: "CmdOrCtrl+O" },
        { type: "separator" },
        { label: t("actions.save"), accelerator: "CmdOrCtrl+S" },
        { type: "separator" },
        { label: t("actions.close"), role: "close" },
      ],
    },
    {
      label: t("menu.edit"),
      submenu: [
        { role: "undo" },
        { role: "redo" },
        { type: "separator" },
        { role: "cut" },
        { role: "copy" },
        { role: "paste" },
      ],
    },
    {
      label: t("menu.view"),
      submenu: [
        { role: "reload" },
        { role: "toggleDevTools" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
      ],
    },
    {
      label: t("menu.window"),
      submenu: [{ role: "minimize" }, { role: "zoom" }],
    },
    {
      label: t("menu.help"),
      submenu: [{ label: t("settings.about") }],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 800, height: 600,
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "index.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.loadFile(path.join(__dirname, "..", "renderer", "index.html"));
  buildMenu();

  // Rebuild menu on language change
  ipcMain.handle("i18n:set-language", (_, lang) => {
    store.set("language", lang);
    buildMenu();
    return { ok: true, lang };
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// IPC handlers for renderer
ipcMain.handle("i18n:translate", (_, key, params) => t(key, params));
ipcMain.handle("i18n:get-language", () => getLang());
ipcMain.handle("i18n:get-all", () => translations[getLang()]);
