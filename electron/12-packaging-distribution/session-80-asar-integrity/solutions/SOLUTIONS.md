# پاسخ‌ها

## آسان
1. `cd src && npm install && npm run pack:asar` → `dist/app.asar` ساخته می‌شود
2. `npx asar list dist/app.asar` → لیست فایل‌ها

## متوسط
3. ```yaml
   asarUnpack:
     - "**/*.node"
   ```
4. ```js
   const { flipFuses, FuseVersion, FuseV1Options } = require('@electron/fuses');
   await flipFuses('dist/win-unpacked/YourApp.exe', {
     version: FuseVersion.V1,
     [FuseV1Options.OnlyLoadAppFromAsar]: true,
   });
   ```

## سخت
5. ```js
   const { flipFuses, FuseVersion, FuseV1Options } = require('@electron/fuses');
   await flipFuses(exePath, {
     version: FuseVersion.V1,
     [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
     [FuseV1Options.OnlyLoadAppFromAsar]: true,
     [FuseV1Options.EnableCookieEncryption]: true,
   });
   ```
6. `npx asar extract-file dist/app.asar src/main/index.js`
