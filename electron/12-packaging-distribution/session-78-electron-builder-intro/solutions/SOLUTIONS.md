# پاسخ‌ها

## آسان
1. `cd src && npm install && npm start`
2. `npx electron-builder --dir` → `dist/win-unpacked/` (روی ویندوز)

## متوسط
3. `"productName": "My Cool App"` → خروجی `My Cool App Setup x.x.x.exe`
4. ```json
   "files": ["src/main/**/*", "src/preload/**/*", "src/renderer/**/*", "package.json"]
   ```

## سخت
5. ```json
   "win": {"target": ["nsis"]},
   "mac": {"target": ["dmg","zip"]},
   "linux": {"target": ["AppImage","deb","rpm"]}
   ```
6. `electron-builder.yml` در root بسازید و `"build": {}` را از package.json حذف کنید —
   electron-builder خودش yml را پیدا می‌کند.
