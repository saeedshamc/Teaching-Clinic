# پاسخ تمرین‌های جلسه ۱۰

## آسان

### ۱
```js
mainWindow = new BrowserWindow({
  width: 1200,  // تغییر از 1000
  height: 700,
  // ...
});
```

### ۲
```js
contextBridge.exposeInMainWorld("electronAPI", {
  // ...
  appName: "My Electron App",
});
```

## متوسط

### ۳
```js
// main.js
ipcMain.handle("get-timestamp", async () => {
  return new Date().toISOString();
});
```

```js
// preload.js
getTimestamp: () => ipcRenderer.invoke("get-timestamp"),
```

```js
// renderer.js
const timestamp = await window.electronAPI.getTimestamp();
```

### ۴
```html
<button onclick="loadSystemInfo()">Load System Info</button>
```
(قبلاً در index.html هست — فقط handler را در renderer.js اضافه کنید)

## سخت

### ۵
`contextIsolation: false` در `webPreferences` — در DevTools می‌توانید `require` را ببینید. **این ناامن است** و فقط برای یادگیری موقت است.

### ۶
```js
// main.js
const fs = require("fs");
ipcMain.handle("read-file", async (event, filePath) => {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch (err) {
    return `Error: ${err.message}`;
  }
});
```

```js
// preload.js
readFile: (path) => ipcRenderer.invoke("read-file", path),
```
