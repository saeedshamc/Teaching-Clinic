# جلسه ۲۳ — MessagePort و MessageChannel

## اهداف یادگیری
- MessageChannel و MessagePort در Electron
- انتقال port بین main و renderer با `postMessage`
- الگوی duplex communication مستقیم
- چرا MessagePort برای throughput بالا بهتر است
- محدودیت‌ها و security considerations

## پیش‌نیازها
- جلسه ۲۲: Typed IPC

## مدت زمان پیشنهادی
۵۵ دقیقه

## MessageChannel چیست؟

یک جفت MessagePort که می‌توانند مستقیماً با هم پیام رد و بدل کنند — بدون involvement مکرر ipcMain. Port را یک بار transfer می‌کنید و بعد کانال مستقیم دارید.

## ایجاد در main

```js
const { MessageChannelMain } = require("electron");

const { port1, port2 } = new MessageChannelMain();

// port1 برای main، port2 برای renderer
port1.on("message", (e) => console.log("from renderer:", e.data));
port1.postMessage({ type: "ready" });

// انتقال port2 به renderer
mainWindow.webContents.postMessage("port", null, [port2]);
```

## دریافت در preload

```js
ipcRenderer.on("port", (event) => {
  const [port] = event.ports;
  port.onmessage = (e) => console.log("from main:", e.data);
  port.postMessage({ type: "hello" });
});
```

## چرا MessagePort؟

- IPC معمولی: هر پیام از ipcMain/ipcRenderer عبور می‌کند
- MessagePort: کانال مستقیم، overhead کمتر برای پیام‌های پرتکرار
- مناسب: streaming data، progress updates پرتکرار، real-time data

## محدودیت‌ها

- port فقط یک بار قابل transfer است
- structured clone فقط (نه function)
- با sandbox سازگار است اما باید در preload مدیریت شود

## کد جلسه
`src/` — چت real-time با MessagePort

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- تلاش برای استفاده از port بعد از transfer
- فراموش کردن `event.ports` در preload
- ارسال دادهٔ غیرقابل serialize

## جمع‌بندی
- MessagePort = کانال مستقیم duplex
- transfer یک‌بارمصرف
- برای throughput بالا و real-time
- جلسه بعد: امنیت IPC + Capstone
