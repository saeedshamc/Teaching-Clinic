# جلسه ۳۰ — Dark Mode و Theme System

## اهداف یادگیری
- `nativeTheme` برای تشخیص theme سیستم
- `nativeTheme.themeSource` برای تنظیم
- IPC برای sync کردن theme بین main و renderer
- ذخیرهٔ preference کاربر
- CSS variables + class-based theming
- چند theme (light/dark/system/custom)

## پیش‌نیازها
- جلسه ۲۹: Tailwind CSS

## مدت زمان پیشنهادی
۵۰ دقیقه

## nativeTheme

```js
const { nativeTheme } = require("electron");

nativeTheme.shouldUseDarkColors; // true/false — theme فعلی سیستم
nativeTheme.themeSource = "dark"; // "system" | "light" | "dark"

nativeTheme.on("updated", () => {
  // وقتی کاربر theme سیستم را عوض می‌کند
});
```

## سه حالت theme

| mode | رفتار |
|---|---|
| `system` | پیروی از OS |
| `light` | همیشه روشن |
| `dark` | همیشه تیره |
| `custom` | تم سفارشی کاربر |

## IPC برای theme

```js
// main
ipcMain.handle("theme:get", () => nativeTheme.shouldUseDarkColors ? "dark" : "light");
ipcMain.handle("theme:set", (e, mode) => { nativeTheme.themeSource = mode; });

// renderer
const isDark = await window.theme.get();
document.documentElement.classList.toggle("dark", isDark);
```

## کد جلسه
`src/` — اپ با theme کامل (system/light/dark + custom colors)

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- فراموش کردن `nativeTheme.on("updated")` برای react به تغییر سیستم
- themeSource را در renderer تنظیم کردن (فقط در main)
- CSS که به `.dark` class وابسته نیست → با themeSource کار نمی‌کند

## جمع‌بندی
- nativeTheme = منبع حقیقت theme
- themeSource برای کنترل
- IPC برای sync به renderer
- جلسه بعد: Frameless Window و Titlebar سفارشی
