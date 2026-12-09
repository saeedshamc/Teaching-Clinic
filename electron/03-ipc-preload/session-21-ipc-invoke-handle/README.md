# جلسه ۲۱ — invoke/handle (Request-Response)

## اهداف یادگیری
- `ipcRenderer.invoke` و `ipcMain.handle`
- Promise-based IPC
- error propagation خودکار
- `event.senderFrame` در handle
- timeout و cancellation
- وقتی invoke بهتر از send/on است

## پیش‌نیازها
- جلسه ۲۰: ipcMain.on

## مدت زمان پیشنهادی
۵۰ دقیقه

## invoke/handle

```js
// preload
const result = await window.api.readFile(path);

// preload.js
readFile: (p) => ipcRenderer.invoke("fs:read", p),

// main.js
ipcMain.handle("fs:read", async (event, filePath) => {
  const data = await fs.promises.readFile(filePath, "utf8");
  return data;
});
```

## چرا invoke بهتر است؟

| ویژگی | send/on | invoke/handle |
|---|---|---|
| پاسخ | دستی با sender.send | خودکار با return |
| خطا | دستی | `throw` → Promise reject در renderer |
| async | | native async/await |
| type safety | سخت | آسان‌تر |

## Error Handling

```js
// main
ipcMain.handle("divide", (e, a, b) => {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
});

// renderer
try {
  const r = await window.api.divide(10, 0);
} catch (err) {
  console.log("Error:", err.message); // "Division by zero"
}
```

## senderFrame در handle

```js
ipcMain.handle("get-data", (event, key) => {
  const url = event.senderFrame.url;
  if (!isAllowed(url)) throw new Error("Forbidden");
  return db.get(key);
});
```

## Timeout

```js
// renderer — با Promise.race
const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 5000));
const result = await Promise.race([window.api.slowOp(), timeout]);
```

## کد جلسه
`src/` — ماشین‌حساب با invoke/handle + error handling

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- فراموش کردن `await` در renderer
- throw کردن Error object غیرقابل serialize
- invoke در حلقه بدون debounce

## جمع‌بندی
- invoke/handle = Promise-based request-response
- throw در main → catch در renderer
- senderFrame برای security
- جلسه بعد: IPC تایپ‌دار
