# جلسه ۲۰ — ipcMain.on عمیق

## اهداف یادگیری
- `ipcMain.on` و event object
- `event.sender` برای پاسخ به فرستنده
- `event.senderFrame` برای اعتبارسنجی مبدأ
- `ipcMain.once` و `removeListener`
- الگوهای handle یک‌بارمصرف
- تفاوت on با handle

## پیش‌نیازها
- جلسه ۱۹: send/on

## مدت زمان پیشنهادی
۴۵ دقیقه

## event object

```js
ipcMain.on("channel", (event, ...args) => {
  event.sender;        // WebContents فرستنده
  event.senderFrame;   // فریم فرستنده (برای security)
  event.senderFrame.url; // URL صفحهٔ فرستنده
});
```

## پاسخ به فرستنده

```js
ipcMain.on("ping", (event) => {
  event.sender.send("pong", Date.now());
});
```

## اعتبارسنجی مبدأ (مهم امنیتی)

```js
ipcMain.on("dangerous", (event, data) => {
  const url = event.senderFrame.url;
  if (!url.startsWith("file://") || !url.includes("index.html")) {
    console.warn("Blocked IPC from:", url);
    return;
  }
  // پردازش
});
```

## once و removeListener

```js
ipcMain.once("init", handler);       // فقط یک بار
ipcMain.removeListener("ch", fn);    // حذف listener
ipcMain.removeAllListeners("ch");    // حذف همه
```

## on در برابر handle

| | `ipcMain.on` | `ipcMain.handle` |
|---|---|---|
| پاسخ | دستی با `sender.send` | خودکار با return value |
| خطا | باید دستی catch | Promise rejection خودکار |
| استفاده | fire-and-forget، push | request-response |

## کد جلسه
`src/` — فرم تماس با validation در main

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- trust کردن data بدون validation
- فراموش کردن چک `senderFrame.url`
- `removeAllListeners` که listenerهای سیستم را هم حذف می‌کند

## جمع‌بندی
- event.sender برای پاسخ مستقیم
- senderFrame.url برای security validation
- once برای عملیات یک‌بارمصرف
- جلسه بعد: invoke/handle
