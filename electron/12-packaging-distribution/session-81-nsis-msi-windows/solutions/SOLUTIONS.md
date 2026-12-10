# پاسخ‌ها

## آسان
1. `cd src && npm install && npm run dist:nsis` → `dist/Session81-Setup-1.0.0.exe`
2. `npm run dist:portable` → `dist/Session81-Portable-1.0.0.exe`

## متوسط
3. `oneClick: true` → بدون wizard، نصب خودکار
4. `perMachine: true` → نصب برای همه کاربران، نیاز به admin

## سخت
5. ```nsis
   !macro customInstall
     WriteRegStr HKCU "Software\MyApp\Settings" "Theme" "dark"
     WriteRegDWORD HKCU "Software\MyApp\Settings" "LaunchCount" "0"
   !macroend
   ```
6. `allowToChangeInstallationDirectory: false` → کاربر نمی‌تواند مسیر را عوض کند
