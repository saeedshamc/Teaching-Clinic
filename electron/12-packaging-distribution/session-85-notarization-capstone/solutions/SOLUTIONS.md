# پاسخ‌ها

## آسان
1. `appId`, `productName`, `owner`, `repo` را تغییر دهید
2. ```yaml
   publish:
     provider: github
     owner: yourorg
     repo: yourapp
   ```

## متوسط
3. ```yaml
   mac:
     notarize: true
   ```
4. ```yaml
   generateUpdatesFilesForAllChannels: true
   ```

## سخت
5. ```js
   function signWindows(exePath) {
     execSync(`signtool sign /fd SHA256 /f cert.pfx /p ${pass} "${exePath}"`);
   }
   ```
6. `ls dist/*.yml` → `latest.yml` (Windows/Linux), `latest-mac.yml` (macOS)
