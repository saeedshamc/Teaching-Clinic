# جلسه ۴۹ — fetch و net module

## اهداف یادگیری
- `fetch` در renderer (Web API)
- `net` module در main (Electron)
- تفاوت fetch renderer و net main
- HTTP requests با headers
- error handling
- proxy و SSL

## پیش‌نیازها
- جلسه ۴۸: Storage Capstone

## مدت زمان پیشنهادی
۴۵ دقیقه

## fetch در Renderer

```js
// renderer — Web API استاندارد
const res = await fetch("https://api.example.com/data", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ key: "value" }),
});
const data = await res.json();
```

## net module در Main

```js
const { net } = require("electron");

// net.fetch — مثل fetch اما در main process
const res = await net.fetch("https://api.example.com/data");
const data = await res.json();

// net.request — قدیمی‌تر، callback-based
const request = net.request("https://api.example.com");
request.on("response", (response) => {
  response.on("data", (chunk) => console.log(chunk));
});
request.end();
```

## تفاوت fetch و net

| | fetch (renderer) | net.fetch (main) |
|---|---|---|
| environment | renderer | main |
| proxy | OS proxy | OS proxy |
| SSL | Chromium | Chromium |
| CORS | اعمال می‌شود | اعمال نمی‌شود |

## کد جلسه
`src/` — API client با net و fetch

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- fetch در renderer به CORS گیر می‌کند → از net در main استفاده کنید
- net.request بدون end() → hang
- SSL certificate errors در corporate networks

## جمع‌بندی
- fetch برای renderer، net برای main
- net.fetch مدرن‌تر از net.request
- CORS فقط در renderer
- جلسه بعد: WebSocket client
