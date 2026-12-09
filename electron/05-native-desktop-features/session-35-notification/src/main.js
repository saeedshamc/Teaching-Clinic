const { app, BrowserWindow, Notification, ipcMain, nativeImage } = require("electron");
const path = require("path");

let win;

app.whenReady().then(() => {
  app.setAppUserModelId("com.example.myapp"); // برای Windows notifications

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

function sendNotification(title, body, icon) {
  if (!Notification.isSupported()) return false;

  const notif = new Notification({
    title,
    body,
    icon: icon || path.join(__dirname, "icon.png"),
    silent: false,
  });

  notif.on("click", () => {
    win.show();
    win.focus();
  });

  notif.show();
  return true;
}

ipcMain.handle("notify:send", (e, title, body) => sendNotification(title, body));
ipcMain.handle("notify:supported", () => Notification.isSupported());

// نمونه notification خودکار بعد از 3 ثانیه
setTimeout(() => {
  sendNotification("Welcome!", "Your app is ready.");
}, 3000);
