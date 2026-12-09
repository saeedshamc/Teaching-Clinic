# جلسه ۶۲ — Content Security Policy و Permissions Policy

## اهداف یادگیری
- CSP چیست و چرا در Electron حیاتی است
- نوشتن CSP سخت‌گیرانه برای اپ Electron
- `session.setPermissionRequestHandler` برای کنترل دسترسی‌ها
- HTTP header vs meta tag در Electron
- CSP برای محتوای ریموت (iframe، webview)

## پیش‌نیازها
- جلسه ۶۱: contextIsolation و sandbox
- دانش HTML basics

## مدت زمان پیشنهادی
۵۰ دقیقه

## CSP چیست؟

Content Security Policy لیستی از منابعی است که صفحه اجازه دارد بارگذاری/اجرا کند:
- `script-src` — کجا JavaScript می‌تواند بیاید
- `style-src` — CSS
- `img-src` — تصاویر
- `connect-src` — fetch/XHR/WebSocket
- `frame-src` — iframe
- `default-src` — fallback برای directiveهای تعریف‌نشده

بدون CSP، یک XSS می‌تواند هر اسکریپتی را از هر جایی inject کند. با CSP حتی اگر XSS رخ دهد، مرورگر فقط اسکریپت‌های whitelist‌شده را اجرا می‌کند.

## CSP برای اپ Electron

چون فایل‌های لوکال (`file://`) هستند، CSP را می‌توانید با `<meta>` tag در HTML یا HTTP header (اگر local server دارید) تنظیم کنید.

```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'self';
               script-src 'self';
               style-src 'self' 'unsafe-inline';
               img-src 'self' data:;
               connect-src 'self' https://api.example.com;
               font-src 'self';
               object-src 'none';
               base-uri 'none';
               frame-ancestors 'none'">
```

### توضیح directiveها
- `'self'` — فقط فایل‌های همان origin (در Electron: `file://`)
- `'unsafe-inline'` — اجازهٔ inline script/style — **تا حد ممکن حذف کنید**
- `data:` — اجازهٔ data URI برای تصاویر (معمولاً OK)
- `object-src 'none'` — Flash/plugin را کامل ببندید
- `base-uri 'none'` — جلوگیری از `<base>` hijack
- `frame-ancestors 'none'` — جلوگیری از embedding در iframe خارجی

## Permissions Policy

Permissions Policy (قبلاً Feature Policy) کنترل می‌کند مرورگر چه APIهایی در دسترس صفحه باشد:

```html
<meta http-equiv="Permissions-Policy"
      content="camera=(), microphone=(), geolocation=(), payment=(), usb=()">
```

در Electron همچنین `session.setPermissionRequestHandler` در main کنترل دقیق‌تری می‌دهد:

```js
session.defaultSession.setPermissionRequestHandler((wc, permission, callback, details) => {
  // فقط permissionهای لازم را اجازه بدهید
  const allowed = ["clipboard-sanitized-write"];
  callback(allowed.includes(permission));
});

session.defaultSession.setPermissionCheckHandler((wc, permission) => {
  return ["clipboard-sanitized-write"].includes(permission);
});
```

Permissionهای رایج Electron: `media`, `geolocation`, `notifications`, `clipboard-read`, `clipboard-sanitized-write`, `fullscreen`, `pointerLock`, `midi`.

## کد جلسه
`src/` — اپی با:
- CSP سخت‌گیرانه در HTML
- Permissions Policy
- `setPermissionRequestHandler` در main که فقط چند permission را allow می‌کند
- یک دکمه که سعی می‌کند Notification بگیرد (باید کار کند چون allow کردیم)
- یک دکمه که سعی می‌کند Geolocation بگیرد (باید fail شود چون allow نکردیم)

## نکات امنیتی
- CSP را در development هم فعال نگه دارید تا از اول عادت کنید
- از `unsafe-inline` برای script پرهیز کنید — به‌جایش فایل‌های `.js` جدا
- `unsafe-eval` هرگز — حتی در dev (از HMR استفاده کنید که eval نمی‌خواهد)
- برای production، CSP را در build step تزریق کنید

## خطاهای رایج
- `Refused to execute inline script` → یا CSP را اصلاح کنید یا script را به فایل جدا ببرید
- `font-src` فراموش شده → فونت‌های web font لود نمی‌شوند
- Permission request همیشه deny می‌شود → `setPermissionRequestHandler` را چک کنید
- CSP با meta tag → بعضی directiveها (`frame-ancestors`, `report-uri`) فقط با HTTP header کار می‌کنند

## جمع‌بندی
- CSP = لایهٔ دفاع در برابر XSS
- Permissions Policy = لایهٔ دفاع در برابر دسترسی‌های ناخواسته
- هر دو را از ابتدا فعال کنید
- جلسه بعد: nodeIntegration و Fuses
