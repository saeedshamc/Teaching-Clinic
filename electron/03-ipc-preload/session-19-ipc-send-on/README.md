# جلسه ۱۹ — ipcRenderer.send/on و ipcMain.send

## اهداف یادگیری
- الگوی fire-and-forget با `send`/`on`
- `ipcRenderer.send` → `ipcMain.on`
- `ipcMain.send` → `ipcRenderer.on`
- تفاوت send با invoke/handle
- sender و event object
- محدودیت‌های send (بدون پاسخ)

## پیش‌نیازها
- جلسه ۱۸: preload و contextBridge

## مدت زمان پیشنهادی
۴۵ دقیقه

## دو الگوی IPC

| الگو | جهت | پاسخ؟ | استفاده |
|---|---|---|---|
| `invoke`/`handle` | renderer→main | بله (Promise) | request-response |
| `send`/`on` | دوطرفه | خیر | رویدادها، اطلاع‌رسانی |

## renderer → main

```js
// preload
sendLog: (msg) => ipcRenderer.send("log", msg),

// main
ipcMain.on("log", (event, msg) => {
  console.log("From renderer:", msg);
  // event.sender = webContents فرستنده
});
```

## main → renderer

```js
// main
mainWindow.webContents.send("app-event", { type: "update" });

// preload
onAppEvent: (cb) => ipcRenderer.on("app-event", (e, d) => cb(d)),
```

## رویدادها (Event Emitters)

هر دو `ipcMain` و `ipcRenderer` EventEmitter هستند — می‌توانید چند listener داشته باشید و `removeListener` کنید.

## محدودیت send

`send` منتظر پاسخ نمی‌ماند — برای کارهایی که نیاز به جواب دارند از `invoke` استفاده کنید (جلسه ۲۱).

## کد جلسه
`src/` — چت ساده بین renderer و main با send/on

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- انتظار پاسخ از `send` (ندارد)
- فراموش کردن cleanup `removeListener` → memory leak
- ارسال object غیرقابل serialize (function، DOM node)

## جمع‌بندی
- send/on برای fire-and-forget و push events
- invoke/handle برای request-response
- sender برای شناسایی فرستنده
- جلسه بعد: ipcMain.on عمیق‌تر
