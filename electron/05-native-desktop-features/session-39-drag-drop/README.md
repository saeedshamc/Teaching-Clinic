# جلسه ۳۹ — Drag & Drop فایل

## اهداف یادگیری
- `webContents.startDrag` برای drag از renderer
- HTML5 drag & drop در renderer
- `webUtils.getPathForFile` برای file path
- drop files روی window
- drag image custom
- file validation

## پیش‌نیازها
- جلسه ۳۸: Global Shortcut

## مدت زمان پیشنهادی
۵۰ دقیقه

## Drag از Renderer به خارج

```js
// preload
contextBridge.exposeInMainWorld("drag", {
  start: (filePath) => ipcRenderer.send("drag:start", filePath),
});

// main
ipcMain.on("drag:start", (event, filePath) => {
  event.sender.startDrag({
    file: filePath,
    files: [filePath],
  });
});
```

## Drop روی Window

```html
<!-- renderer -->
<div id="drop-zone" ondragover="event.preventDefault()" ondrop="handleDrop(event)">
  Drop files here
</div>
<script>
function handleDrop(e) {
  e.preventDefault();
  const files = e.dataTransfer.files;
  // WebUtils برای گرفتن path
  const paths = [...files].map(f => window.webUtils.getPathForFile(f));
  // یا از طریق IPC
}
</script>
```

## webUtils.getPathForFile

```js
// preload
const { webUtils } = require("electron");
contextBridge.exposeInMainWorld("fileUtils", {
  getPath: (file) => webUtils.getPathForFile(file),
});
```

## کد جلسه
`src/` — file drop zone + drag out

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- `e.dataTransfer.files` بدون webUtils → path نمی‌دهد
- فراموش کردن `event.preventDefault()` در dragover
- drag image پیش‌فرض بد → custom drag image

## جمع‌بندی
- startDrag برای drag به خارج
- HTML5 DnD برای drop داخل
- webUtils.getPathForFile برای path
- جلسه بعد: shell و Utility
