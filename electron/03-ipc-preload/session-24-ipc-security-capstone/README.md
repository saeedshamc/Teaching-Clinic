# جلسه ۲۴ — امنیت IPC + Capstone

## اهداف یادگیری
- threat model برای IPC
- اعتبارسنجی sender و payload
- حداقل سطح دسترسی (least privilege)
- rate limiting و audit logging
- الگوهای امن برای invoke/handle
- Capstone: اپ کامل با IPC امن

## پیش‌نیازها
- جلسات ۱۸–۲۳

## مدت زمان پیشنهادی
۷۵ دقیقه

## Threat Model

| تهدید | سناریو | دفاع |
|---|---|---|
| XSS در renderer | اسکریپت مخرب IPC صدا می‌زند | contextIsolation + whitelist channels |
| IPC spoofing | فرستادن دادهٔ نامعتبر | validation در main |
| Origin attack | محتوای remote IPC می‌فرستد | senderFrame.url check |
| DoS | invokeهای پیاپی | rate limiting |
| Data leak | expose بیش از حد API | حداقل سطح دسترسی |

## چک‌لیست امنیتی

```js
// ۱. sender validation
const ALLOWED = ["file://", "app://"];
function checkSender(event) {
  const url = event.senderFrame?.url || "";
  return ALLOWED.some(p => url.startsWith(p));
}

// ۲. payload validation
function validate(data, schema) { ... }

// ۳. rate limiting
const hits = new Map();
function rateLimit(senderId, max = 60, window = 60000) {
  const now = Date.now();
  const arr = (hits.get(senderId) || []).filter(t => now - t < window);
  if (arr.length >= max) throw new Error("Rate limit exceeded");
  arr.push(now); hits.set(senderId, arr);
}
```

## الگوی Secure Handler

```js
ipcMain.handle("file:read", async (event, path) => {
  checkSender(event);                    // ۱
  rateLimit(event.sender.id);            // ۲
  const cleanPath = validatePath(path);  // ۳
  return fs.promises.readFile(cleanPath, "utf8"); // ۴
});
```

## Capstone — Secure Mini App
اپ با: whitelist channels، validation، rate limiting، audit log، و contextIsolation کامل.

## کد جلسه
`src/` — Capstone کامل

```bash
cd src && npm install && npm start
```

## جمع‌بندی
- هر IPC call یک attack surface است
- validation همیشه در main (نه فقط renderer)
- rate limiting برای محافظت از DoS
- جلسه بعد: فاز ۳ — UI Renderer
