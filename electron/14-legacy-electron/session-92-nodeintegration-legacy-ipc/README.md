# جلسه ۹۲ — Legacy: nodeIntegration و IPC قدیمی

## اهداف یادگیری
- `nodeIntegration: true` چیست و چرا خطرناک است
- `ipcRenderer.send` vs `ipcRenderer.invoke` قدیمی
- `ipcMain.on` vs `ipcMain.handle`
- synchronous IPC (`sendSync`) — چرا بد است
- Migration به modern IPC

## پیش‌نیازها
- جلسه ۹۱: remote module
- جلسه‌های ۱۹-۲۱: IPC basics

## مدت زمان پیشنهادی
۴۰ دقیقه

## nodeIntegration: true

```js
// OLD — UNSAFE
webPreferences: {
  nodeIntegration: true,   // renderer can use require()
  contextIsolation: false, // no isolation
}
```

با `nodeIntegration: true`:
- Renderer می‌تواند `require('fs')` کند
- `require('child_process')` → command execution
- هر XSS = full system access

## ipcRenderer.send (fire-and-forget)

```js
// OLD pattern — no response
ipcRenderer.send("channel", data);

// Main side
ipcMain.on("channel", (event, data) => {
  // process data
  // NO WAY to send response back to renderer
});
```

مشکل: اگر به response نیاز داشته باشید، باید `webContents.send` برگردانید — complex.

## ipcRenderer.invoke (modern)

```js
// MODERN — request/response
const result = await ipcRenderer.invoke("channel", data);

// Main side
ipcMain.handle("channel", async (event, data) => {
  return result; // directly returned to renderer
});
```

## sendSync — VERY BAD

```js
// OLD — synchronous IPC (blocks both processes!)
const result = ipcRenderer.sendSync("channel", data);

// Main side
ipcMain.on("channel", (event, data) => {
  event.returnValue = result; // sync response
});
```

چرا بد:
- Renderer freeze تا main پاسخ دهد
- Main freeze تا renderer درخواست دهد
- Deadlock possibility
- Performance killer

## Migration Path

| Old | New |
|-----|-----|
| `nodeIntegration: true` | `preload` + `contextBridge` |
| `ipcRenderer.send` | `ipcRenderer.invoke` |
| `ipcMain.on` | `ipcMain.handle` |
| `sendSync` | `invoke` (async) |
| `event.returnValue` | `return` value |

## کد جلسه
`src/` — مقایسه:
- `legacy/` — send/sendSync pattern
- `modern/` — invoke/handle pattern

## نکات
- `sendSync` در Electron 12 منسوخ شد
- `invoke/handle` از Electron 7 موجود است
- هر `send` که نیاز به response دارد → `invoke`
- `contextIsolation: true` + `sandbox: true` = best security

## جمع‌بندی
- nodeIntegration = renderer has Node.js access = dangerous
- send/invoke = one-way vs request-response
- sendSync = blocking = bad
- Migration به invoke/handle + contextBridge
- جلسه بعد: electron-packager و مهاجرت
