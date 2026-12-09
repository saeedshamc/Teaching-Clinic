const { app, BrowserWindow, session, ipcMain, Notification } = require("electron");
const path = require("path");

// Permissions we explicitly allow — everything else is denied.
const ALLOWED_PERMISSIONS = new Set([
  "notifications",
  "clipboard-sanitized-write",
  "fullscreen",
]);

app.whenReady().then(() => {
  // ---------- Permission handlers ----------
  session.defaultSession.setPermissionRequestHandler(
    (webContents, permission, callback, details) => {
      const url = details.requestingUrl || "";
      console.log(`[perm] request: ${permission} from ${url}`);
      callback(ALLOWED_PERMISSIONS.has(permission));
    }
  );

  session.defaultSession.setPermissionCheckHandler(
    (webContents, permission, requestingOrigin, details) => {
      return ALLOWED_PERMISSIONS.has(permission);
    }
  );

  const win = new BrowserWindow({
    width: 800, height: 600,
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

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) app.emit("ready");
});

// ---------- Demo IPC: notification + geolocation ----------
ipcMain.handle("notify", (_e, { title, body }) => {
  if (typeof title !== "string" || title.length > 100) throw new Error("invalid title");
  if (typeof body !== "string" || body.length > 500) throw new Error("invalid body");
  if (Notification.isSupported()) {
    new Notification({ title, body }).show();
    return { ok: true };
  }
  return { ok: false, reason: "not supported" };
});

ipcMain.handle("geo:get", async () => {
  // Geolocation is NOT in ALLOWED_PERMISSIONS, so this should be denied
  // by the permission handlers. We demonstrate by attempting it anyway
  // and letting the browser's permission system reject it.
  return new Promise((resolve, reject) => {
    const win = BrowserWindow.getAllWindows()[0];
    if (!win) return reject(new Error("no window"));
    win.webContents.executeJavaScript(`
      new Promise((res, rej) => {
        navigator.geolocation.getCurrentPosition(
          p => res({lat: p.coords.latitude, lng: p.coords.longitude}),
          e => rej(new Error(e.message)),
          {timeout: 5000}
        );
      })
    `).then(resolve).catch(reject);
  });
});
