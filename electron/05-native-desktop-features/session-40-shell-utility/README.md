# جلسه ۴۰ — shell و Utility

## اهداف یادگیری
- `shell.openExternal` برای URL
- `shell.openPath` برای فایل
- `shell.showItemInFolder`
- `shell.beep`, `shell.trashItem`
- `shell.readShortcutLink`
- `app.getPath` برای system paths
- utility functions

## پیش‌نیازها
- جلسه ۳۹: Drag & Drop

## مدت زمان پیشنهادی
۴۰ دقیقه

## shell functions

```js
const { shell, app } = require("electron");

// باز کردن URL در مرورگر
await shell.openExternal("https://example.com");

// باز کردن فایل با برنامهٔ پیش‌فرض
await shell.openPath("/path/to/file.txt");

// نمایش فایل در explorer/finder
shell.showItemInFolder("/path/to/file.txt");

// صدای سیستمی
shell.beep();

// حذف به recycle bin (نه delete دائمی)
await shell.trashItem("/path/to/file.txt");

// خواندن shortcut (.lnk, .url)
const shortcut = await shell.readShortcutLink("C:\path\to\shortcut.lnk");
```

## app.getPath

```js
app.getPath("home");        // home directory
app.getPath("appData");     // AppData/Roaming
app.getPath("userData");    // per-app data
app.getPath("documents");   // Documents
app.getPath("downloads");   // Downloads
app.getPath("desktop");     // Desktop
app.getPath("temp");        // temp directory
app.getPath("exe");         // executable path
```

## کد جلسه
`src/` — shell utilities UI

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- `shell.openExternal` با URL نامعتبر → error
- `shell.openPath` روی فایل binary → برنامهٔ اشتباه باز می‌کند
- `trashItem` روی فایل read-only → fail

## جمع‌بندی
- shell = تعامل با OS
- openExternal/openPath/showItemInFolder
- app.getPath برای system paths
- جلسه بعد: Protocol و Deep Link
