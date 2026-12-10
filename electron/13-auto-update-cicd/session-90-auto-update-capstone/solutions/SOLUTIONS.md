# پاسخ‌ها

## آسان
1. `cd src && npm run server` → `curl http://localhost:3000/myapp/stable/latest.yml`
2. Beta button → `setChannel('beta')` → feed URL تغییر می‌کند

## متوسط
3. `updates/beta/latest.yml` بسازید با version بالاتر
4. `setInterval(..., 30 * 60 * 1000)`

## سخت
5. ```js
autoUpdater.on("update-downloaded", (info) => {
  // send to analytics endpoint
  fetch("https://analytics.example.com/track", {
    method: "POST",
    body: JSON.stringify({ event: "update_downloaded", version: info.version })
  });
});
   ```
6. ```js
   // Keep previous installer, allow downgrade via manual download
   // یا version pinning در latest.yml
   ```
