# جلسه ۹۱ — Legacy: remote module

## اهداف یادگیری
- `@electron/remote` چیست و چرا منسوخ شد
- چرا remote خطرناک است
- جایگزین مدرن: IPC + contextBridge
- مهاجرت از remote به IPC

## پیش‌نیازها
- جلسه‌های ۱۸-۲۴: IPC و preload
- آشنایی با Electron security

## مدت زمان پیشنهادی
۴۰ دقیقه

## remote module چیست؟

`@electron/remote` اجازه می‌داد renderer مستقیماً به main process modules دسترسی داشته باشد:

```js
// OLD — renderer process (خطرناک!)
const { remote } = require("electron");
const { dialog } = remote;
const { app } = remote;

// یا حتی:
const fs = remote.require("fs");
const { exec } = remote.require("child_process");
```

## چرا منسوخ شد؟

- **XSS = RCE**: اگر هر XSS در renderer باشد، مهاجم می‌تواند `child_process.exec` را صدا بزند
- **هیچ boundary نیست**: renderer مستقیم به Node.js APIs دسترسی دارد
- **contextIsolation را بی‌معنی می‌کند**
- **sandbox را دور می‌زند**

## جایگزین مدرن

```js
// main.js — IPC handler
ipcMain.handle("dialog:show-open", async () => {
  const result = await dialog.showOpenDialog({ properties: ["openFile"] });
  return result.filePaths[0];
});

// preload.js — contextBridge
contextBridge.exposeInMainWorld("api", {
  showOpenDialog: () => ipcRenderer.invoke("dialog:show-open"),
});

// renderer.js
const filePath = await window.api.showOpenDialog();
```

## مقایسه

| remote (old) | IPC (modern) |
|---|---|
| مستقیم به main | از طریق preload |
| همهٔ Node APIs | فقط آنچه expose شده |
| XSS = RCE | XSS محدود به renderer |
| contextIsolation useless | contextIsolation کار می‌کند |
| sandbox bypass | sandbox respected |

## کد جلسه
`src/` — دو نسخه:
- `legacy/` — remote module usage (فقط برای یادگیری)
- `modern/` — IPC + contextBridge جایگزین

## نکات
- `remote` در Electron 14 حذف شد
- هرگز در production استفاده نکنید
- برای migration: هر remote call را به IPC تبدیل کنید
- `contextBridge` فقط آنچه لازم است expose می‌کند

## جمع‌بندی
- remote = anti-pattern امنیتی
- IPC + contextBridge = راه مدرن
- XSS در renderer دیگر RCE نیست
- جلسه بعد: nodeIntegration و IPC قدیمی
