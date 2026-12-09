# جلسه ۶۴ — محتوای ریموت (Remote Content) در Electron

## اهداف یادگیری
- چرا لود کردن URL ریموت در Electron خطرناک است
- `loadURL` vs `loadFile` — چه زمانی هر کدام
- session partition برای محتوای ریموت
- CSP برای محتوای خارجی
- navigation guards و popup handling
- webview tag و risks آن

## پیش‌نیازها
- جلسات ۶۱–۶۳
- دانش HTTP/CORS

## مدت زمان پیشنهادی
۵۰ دقیقه

## قانون طلایی

**هرگز محتوای ریموت را در همان window که به Node/preload دسترسی دارد لود نکنید.**

اگر `loadURL("https://evil.com")` را روی windowی با preload اجرا کنید، آن سایت می‌تواند از `window.api` شما سوءاستفاده کند.

## الگوهای امن

### ۱. window جداگانه بدون preload

```js
const remoteWin = new BrowserWindow({
  webPreferences: {
    contextIsolation: true,
    nodeIntegration: false,
    sandbox: true,
    // بدون preload — هیچ APIای expose نمی‌شود
  },
});
remoteWin.loadURL("https://example.com");
```

### ۲. session partition جدا

```js
const remoteSession = session.fromPartition("persist:remote");
// cookieها، cache، permissions جدا از main session
```

### ۳. navigation guards

```js
win.webContents.on("will-navigate", (e, url) => {
  // فقط https://trusted.com اجازه دارد
  if (!url.startsWith("https://trusted.com")) {
    e.preventDefault();
    shell.openExternal(url); // باز کردن در مرورگر سیستم
  }
});

win.webContents.setWindowOpenHandler(({ url }) => {
  shell.openExternal(url); // popups را به مرورگر سیستم بفرست
  return { action: "deny" };
});
```

### ۴. CSP برای ریموت

اگر صفحهٔ ریموت را control می‌کنید، CSP header مناسب را روی سرور بگذارید.
اگر control نمی‌کنید، حداقل navigation guards و session partition جدا استفاده کنید.

## webview tag

`<webview>` یک tag قدیمی است که iframe شبیه به BrowserWindow ایجاد می‌کند. **منسوخ شده** و خطرناک:
- به‌صورت پیش‌فرض `nodeIntegration` را inherit می‌کند (در نسخه‌های قدیمی)
- حملات RCE شناخته‌شده داشته

**جایگزین مدرن:** `WebContentsView` (جلسه‌های ۹۵+) یا iframe با `sandbox` attribute.

```html
<!-- بد -->
<webview src="https://example.com"></webview>

<!-- خوب -->
<iframe sandbox="allow-scripts allow-same-origin" src="https://example.com"></iframe>
```

## کد جلسه
`src/` — اپی که:
- یک window اصلی با UI امن دارد
- دکمه «Open Remote» یک window جداگانه بدون preload باز می‌کند
- navigation guards روی window اصلی
- partition جدا برای remote session
- مقایسه با iframe sandboxed در همان صفحه

## نکات امنیتی
- `webSecurity: false` هرگز — حتی برای تست
- `allowRunningInsecureContent: false`
- remote content را هرگز در همان window با preload نگذارید
- `certificate-error` را handle کنید — هرگز `event.preventDefault()` نکنید مگر cert pinning دارید

## خطاهای رایج
- `loadURL` روی window با preload → سایت ریموت به `window.api` دسترسی پیدا می‌کند
- popup window بدون guards → کاربر به phishing site می‌رود
- `webview` tag →deprecated و ناامن
- `session.defaultSession` برای remote → cookieهای شما با سایت ریموت share می‌شود

## جمع‌بندی
- Remote content = window جداگانه، بدون preload، partition جدا
- Navigation guards همیشه
- `webview` → `WebContentsView` یا iframe sandboxed
- جلسه بعد: اعتبارسنجی IPC
