const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const CONFIG_PATH = path.join(app.getPath("userData"), "config.json");

const DEFAULTS = {
  app: {
    name: "MyApp",
    version: "1.0.0",
    debug: false,
  },
  ui: {
    theme: "dark",
    language: "fa",
    fontSize: 14,
    sidebarWidth: 250,
  },
  features: {
    notifications: true,
    autoUpdate: true,
    telemetry: false,
  },
  server: {
    port: 3000,
    host: "localhost",
  },
};

const SCHEMA = {
  "app.debug": { type: "boolean" },
  "ui.theme": { type: "string", enum: ["light", "dark", "system"] },
  "ui.language": { type: "string", enum: ["fa", "en"] },
  "ui.fontSize": { type: "number", min: 8, max: 32 },
  "ui.sidebarWidth": { type: "number", min: 150, max: 500 },
  "features.notifications": { type: "boolean" },
  "features.autoUpdate": { type: "boolean" },
  "features.telemetry": { type: "boolean" },
  "server.port": { type: "number", min: 1024, max: 65535 },
  "server.host": { type: "string" },
};

function deepMerge(target, source) {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

function getNested(obj, path) {
  return path.split(".").reduce((o, k) => o?.[k], obj);
}

function setNested(obj, path, value) {
  const keys = path.split(".");
  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (!current[keys[i]]) current[keys[i]] = {};
    current = current[keys[i]];
  }
  current[keys[keys.length - 1]] = value;
}

function loadConfig() {
  try {
    const raw = fs.readFileSync(CONFIG_PATH, "utf8");
    const saved = JSON.parse(raw);
    return deepMerge(DEFAULTS, saved);
  } catch {
    return { ...DEFAULTS };
  }
}

function saveConfig(config) {
  const tmp = CONFIG_PATH + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(config, null, 2), "utf8");
  fs.renameSync(tmp, CONFIG_PATH);
}

function validate(key, value) {
  const rule = SCHEMA[key];
  if (!rule) return true;
  if (rule.type === "boolean" && typeof value !== "boolean") return false;
  if (rule.type === "number" && (typeof value !== "number" || value < rule.min || value > rule.max)) return false;
  if (rule.type === "string") {
    if (typeof value !== "string") return false;
    if (rule.enum && !rule.enum.includes(value)) return false;
  }
  return true;
}

let config = loadConfig();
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
  win.webContents.openDevTools();
});
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());

ipcMain.handle("config:get", (e, key) => key ? getNested(config, key) : config);
ipcMain.handle("config:set", (e, key, value) => {
  if (!validate(key, value)) throw new Error(`Invalid value for ${key}`);
  setNested(config, key, value);
  saveConfig(config);
  return getNested(config, key);
});
ipcMain.handle("config:reset", () => {
  config = { ...DEFAULTS };
  saveConfig(config);
  return config;
});
ipcMain.handle("config:path", () => CONFIG_PATH);
