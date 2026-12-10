# جلسه ۹۷ — Internationalization (i18n)

## اهداف یادگیری
- i18n در Electron چیست
- Localization در main و renderer
- RTL support (فارسی، عربی)
- Date/number formatting
- Dynamic language switching

## پیش‌نیازها
- جلسه ۳۲: RTL و رابط فارسی
- آشنایی با Intl API

## مدت زمان پیشنهادی
۴۵ دقیقه

## i18n در Electron

دو لایه localization:
- **Main process**: system dialogs, menus, notifications
- **Renderer**: UI text, dates, numbers

## ساختار فایل‌های ترجمه

```
locales/
├── en.json
├── fa.json
└── ar.json
```

```json
// en.json
{
  "app": {
    "title": "My App",
    "welcome": "Welcome, {name}!"
  },
  "menu": {
    "file": "File",
    "edit": "Edit",
    "view": "View"
  },
  "actions": {
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete"
  }
}
```

```json
// fa.json
{
  "app": {
    "title": "اپلیکیشن من",
    "welcome": "خوش آمدید، {name}!"
  },
  "menu": {
    "file": "فایل",
    "edit": "ویرایش",
    "view": "نمایش"
  },
  "actions": {
    "save": "ذخیره",
    "cancel": "لغو",
    "delete": "حذف"
  }
}
```

## i18n در Main Process

```js
const { app, Menu } = require("electron");
const Store = require("electron-store");
const store = new Store();

const translations = {
  en: require("./locales/en.json"),
  fa: require("./locales/fa.json"),
};

function t(key) {
  const lang = store.get("language", "en");
  return key.split(".").reduce((obj, k) => obj?.[k], translations[lang]) || key;
}

// Menu with translations
const template = [
  {
    label: t("menu.file"),
    submenu: [
      { label: t("actions.save"), accelerator: "CmdOrCtrl+S" },
      { label: t("actions.cancel"), role: "cancel" },
    ],
  },
];
Menu.setApplicationMenu(Menu.buildFromTemplate(template));
```

## i18n در Renderer

```js
// preload.js
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("i18n", {
  t: (key, params) => ipcRenderer.invoke("i18n:translate", key, params),
  getLanguage: () => ipcRenderer.invoke("i18n:get-language"),
  setLanguage: (lang) => ipcRenderer.invoke("i18n:set-language", lang),
});
```

```js
// renderer.js
async function updateUI() {
  const title = await window.i18n.t("app.title");
  const welcome = await window.i18n.t("app.welcome", { name: "User" });
  document.getElementById("title").textContent = title;
  document.getElementById("welcome").textContent = welcome;
}
```

## Date/Number Formatting

```js
// Renderer — native Intl API
const date = new Date();
const formatted = new Intl.DateTimeFormat("fa-IR", {
  year: "numeric", month: "long", day: "numeric"
}).format(date);
// "۱۵ بهمن ۱۴۰۳"

const number = new Intl.NumberFormat("fa-IR").format(1234567);
// "۱٬۲۳۴٬۵۶۷"
```

## RTL Support

```html
<!-- Dynamic direction -->
<html dir="ltr" id="root">
<script>
  const lang = await window.i18n.getLanguage();
  document.documentElement.dir = lang === "fa" || lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lang;
</script>
```

## کد جلسه
`src/` — پروژه با:
- `locales/` — en.json, fa.json
- `main.js` — i18n در main
- `preload.js` — i18n API
- `renderer/` — dynamic language switching

## نکات
- `Intl` API برای dates/numbers/pluralization
- `dir="rtl"` برای RTL languages
- Font: Persian/Arabic fonts needed
- Store language preference در electron-store
- Dynamic switching بدون restart

## جمع‌بندی
- i18n = localization در main + renderer
- JSON files برای translations
- Intl API برای formatting
- RTL برای فارسی/عربی
- جلسه بعد: Capstone Notes App
