# جلسه ۲۶ — Vite در Electron

## اهداف یادگیری
- چرا Vite برای renderer
- `electron-vite` یا `vite-plugin-electron`
- ساختار `src/{main,preload,renderer}`
- HMR در renderer و reload در main
- build برای production
- tsconfig برای Electron + Vite

## پیش‌نیازها
- جلسه ۲۵: HTML/CSS
- آشنایی با npm scripts

## مدت زمان پیشنهادی
۶۰ دقیقه

## چرا Vite؟

بدون Vite، renderer را با فایل‌های ساده HTML/CSS/JS می‌نویسید. برای پروژه‌های واقعی (React، TypeScript، bundle optimization) Vite استاندارد است.

## ابزارها

| ابزار | کار |
|---|---|
| `electron-vite` | wrapper آماده برای Electron + Vite |
| `vite-plugin-electron` | پلاگین رسمی Vite برای Electron |
| `vite` | خود bundler |

## ساختار پروژه

```
src/
├── src/
│   ├── main/index.js      # Main Process
│   ├── preload/index.js   # Preload
│   └── renderer/          # Vite app (index.html + src/)
├── package.json
├── vite.config.js
└── electron.vite.config.js (یا electron-builder.json)
```

## electron-vite config

```js
// electron.vite.config.js
import { defineConfig } from "electron-vite";
import vue from "@vitejs/plugin-vue"; // یا react

export default defineConfig({
  main: { build: { outDir: "out/main" } },
  preload: { build: { outDir: "out/preload" } },
  renderer: {
    plugins: [vue()],
    build: { outDir: "out/renderer" },
  },
});
```

## Scripts

```json
{
  "scripts": {
    "dev": "electron-vite dev",
    "build": "electron-vite build",
    "start": "electron-vite preview"
  }
}
```

## کد جلسه
`src/` — پروژهٔ کامل با electron-vite + vanilla JS renderer

```bash
cd src && npm install && npm run dev
```

## خطاهای رایج
- مسیر preload در main باید به `out/preload/index.js` اشاره کند نه src
- `__dirname` در ESM/build شده متفاوت است → از `import.meta.url`
- HMR فقط در dev کار می‌کند؛ production باید build شود

## جمع‌بندی
- electron-vite = Vite + Electron در یک toolchain
- ساختار سه‌گانه main/preload/renderer
- dev = HMR، build = production bundle
- جلسه بعد: React در Electron
