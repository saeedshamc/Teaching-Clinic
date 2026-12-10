const { app, BaseWindow, WebContentsView, ipcMain } = require("electron");
const path = require("path");

let win;
let sidebarView;
let mainView;

app.whenReady().then(() => {
  // BaseWindow — no own webContents, just a container
  win = new BaseWindow({
    width: 1000,
    height: 700,
    title: "WebContentsView Demo",
  });

  // Sidebar view (navigation)
  sidebarView = new WebContentsView({
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "sidebar.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  sidebarView.webContents.loadFile(path.join(__dirname, "..", "renderer", "sidebar.html"));
  win.contentView.addChildView(sidebarView);
  sidebarView.setBounds({ x: 0, y: 0, width: 250, height: 700 });

  // Main content view
  mainView = new WebContentsView({
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "main.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  mainView.webContents.loadFile(path.join(__dirname, "..", "renderer", "main.html"));
  win.contentView.addChildView(mainView);
  mainView.setBounds({ x: 250, y: 0, width: 750, height: 700 });

  // IPC: sidebar navigates main view
  ipcMain.on("nav:navigate", (event, page) => {
    const sender = event.sender;
    if (sender === sidebarView.webContents) {
      mainView.webContents.loadFile(
        path.join(__dirname, "..", "renderer", `${page}.html`)
      );
    }
  });

  // IPC: main view asks sidebar for current page
  ipcMain.handle("nav:get-current", (event) => {
    return sidebarView.webContents.executeJavaScript(
      "document.querySelector('.active')?.dataset.page || 'home'"
    );
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
