# جلسه ۵۱ — سرور محلی Express در Main

## اهداف یادگیری
- Express server داخل Electron main
- REST API برای renderer
- localhost binding
- dynamic port
- middleware و routes
- integration با IPC

## پیش‌نیازها
- جلسه ۵۰: WebSocket

## مدت زمان پیشنهادی
۵۰ دقیقه

## چرا سرور محلی؟

برای اپ‌هایی که نیاز به backend دارند (multi-window sync، plugin system، external integrations) می‌توانید یک Express server داخل main اجرا کنید.

## Basics

```js
const express = require("express");
const { app, BrowserWindow } = require("electron");

const server = express();
server.use(express.json());

server.get("/api/data", (req, res) => {
  res.json({ message: "Hello from local server" });
});

server.post("/api/data", (req, res) => {
  res.json({ received: req.body });
});

app.whenReady().then(() => {
  server.listen(0, "127.0.0.1", () => { // port 0 = random
    const port = server.address().port;
    console.log(`Server on http://127.0.0.1:${port}`);
    // به renderer بفرست
    win.webContents.send("server:port", port);
  });
});
```

## Dynamic Port

`server.listen(0)` یک port تصادفی آزاد انتخاب می‌کند — برای جلوگیری از conflict.

## Security

- فقط `127.0.0.1` bind کنید (نه `0.0.0.0`)
- API key ساده برای authentication
- CORS محدود به localhost

## کد جلسه
`src/` — local server با REST API

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- bind به `0.0.0.0` → accessible از network
- port hardcoded → conflict
- فراموش کردن `server.close()` در quit

## جمع‌بندی
- Express در main برای local API
- port 0 برای dynamic port
- 127.0.0.1 برای security
- جلسه بعد: REST و Offline mode
