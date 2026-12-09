# پاسخ‌ها
## آسان
1. `npm run dev` → تغییر در renderer.js → صفحه بدون reload به‌روز می‌شود
2. `npm run build` خروجی در `out/` می‌سازد؛ `npm start` آن را اجرا می‌کند
## متوسط
3. `renderer.ts` + `tsconfig.json` با `allowJs: true`
4. `npm i -D @vitejs/plugin-vue` + `plugins:[vue()]` در config
## سخت
5. `vite-plugin-electron` با دو config جدا (main و renderer)
6. `import.meta.env.VITE_API_URL` — فقط متغیرهای `VITE_*` expose می‌شوند
