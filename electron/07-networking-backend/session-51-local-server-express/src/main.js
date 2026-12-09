const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const express = require("express");

let win;
let server;
let serverPort = null;
const API_KEY = "local-secret-key";

function createServer() {
  const app = express();
  app.use(express.json());

  // CORS برای localhost
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "http://localhost:" + serverPort);
    res.header("Access-Control-Allow-Headers", "Content-Type, X-API-Key");
    if (req.method === "OPTIONS") return res.sendStatus(204);
    next();
  });

  // Auth middleware
  app.use((req, res, next) => {
    if (req.path === "/api/health") return next();
    if (req.headers["x-api-key"] !== API_KEY) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    next();
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", port: serverPort });
  });

  // Data endpoints
  const data = { items: [] };

  app.get("/api/items", (req, res) => {
    res.json(data.items);
  });

  app.post("/api/items", (req, res) => {
    const item = { id: Date.now(), ...req.body };
    data.items.push(item);
    res.status(201).json(item);
  });

  app.delete("/api/items/:id", (req, res) => {
    const idx = data.items.findIndex(i => i.id === parseInt(req.params.id));
    if (idx >= 0) data.items.splice(idx, 1);
    res.json({ deleted: idx >= 0 });
  });

  // Get port
  app.get("/api/port", (req, res) => {
    res.json({ port: serverPort });
  });

  return app;
}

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

  server = createServer();
  server.listen(0, "127.0.0.1", () => {
    serverPort = server.address().port;
    console.log(`Local server: http://127.0.0.1:${serverPort}`);
    win.webContents.send("server:ready", { port: serverPort, key: API_KEY });
  });
});

app.on("window-all-closed", () => {
  server?.close();
  process.platform !== "darwin" && app.quit();
});

ipcMain.handle("server:port", () => serverPort);
ipcMain.handle("server:key", () => API_KEY);
