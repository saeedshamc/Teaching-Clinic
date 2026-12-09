# پاسخ پروژه جلسه ۲ — Hello Forge App
همان ساختار `src/` این جلسه را دنبال کنید. نکات کلیدی:

## main.ts
```ts
import { app, BrowserWindow } from "electron";
import path from "node:path";

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 650,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(__dirname, "../renderer/index.html"));
  }
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
```

## preload.ts
```ts
import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("appInfo", {
  platform: process.platform,
  versions: process.versions,
});
```

## renderer
در `index.tsx` از `window.appInfo` استفاده کنید و نسخه‌ها را رندر کنید.
