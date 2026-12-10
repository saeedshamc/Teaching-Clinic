# پاسخ‌ها

## آسان
1. Legacy: `MyApp-win32-x64/` (unpacked) | Modern: `dist/*.exe`, `*.dmg`, `*.AppImage` (installers)
2. ```yaml
   appId: com.yourapp
   productName: YourApp
   win: { target: nsis }
   mac: { target: dmg }
   linux: { target: AppImage }
   ```

## متوسط
3. مراحل guide را قدم به قدم دنبال کنید
4. `build/icon.ico`, `build/icon.icns`, `build/icons/*.png`

## سخت
5. ```js
   // scripts/migrate.js
   const fs = require('fs');
   const pkg = JSON.parse(fs.readFileSync('package.json'));
   pkg.scripts.dist = 'electron-builder';
   delete pkg.devDependencies['electron-packager'];
   pkg.devDependencies['electron-builder'] = '^25.1.8';
   fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2));
   ```
6. `latest.yml` در `dist/` بعد از build با `publish` config
