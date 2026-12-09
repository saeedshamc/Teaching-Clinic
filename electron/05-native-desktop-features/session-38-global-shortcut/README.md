# جلسه ۳۸ — Global Shortcut

## اهداف یادگیری
- `globalShortcut` برای shortcutهای سراسری
- `register` و `unregister`
- accelerator syntax
- shortcut در هر application's context
- cleanup در quit
- multi-shortcut management

## پیش‌نیازها
- جلسه ۳۷: Clipboard

## مدت زمان پیشنهادی
۴۰ دقیقه

## Basics

```js
const { globalShortcut } = require("electron");

// ثبت shortcut
const ret = globalShortcut.register("CommandOrControl+Shift+X", () => {
  console.log("Shortcut triggered!");
  win.show();
});

if (!ret) {
  console.log("Shortcut registration failed");
}

// لغو
// globalShortcut.unregister("CommandOrControl+Shift+X");
// globalShortcut.unregisterAll();
```

## Accelerator Syntax

| Modifier | Example |
|---|---|
| Command/Cmd | `CommandOrControl` یا `Cmd` |
| Control/Ctrl | `Control` یا `Ctrl` |
| Alt/Option | `Alt` یا `Option` |
| Shift | `Shift` |
| Super/Meta | `Super` یا `Meta` |

```js
"CommandOrControl+Shift+I"  // DevTools
"Alt+Space"                  // Quick launcher
"Control+Alt+T"              // Terminal-style
```

## Cleanup

```js
app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});
```

## کد جلسه
`src/` — اپ با global shortcuts

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- فراموش کردن unregisterAll در quit → shortcutها بعد از quit می‌مانند
- accelerator نامعتبر → register false برمی‌گرداند
- تداخل با shortcutهای سیستم‌عامل

## جمع‌بندی
- globalShortcut = shortcut در هر جا
- CommandOrControl برای cross-platform
- unregisterAll در will-quit
- جلسه بعد: Drag & Drop
