# پاسخ‌ها

## آسان
1. `cd src && npm install && npm start`
2. `autoDownload = true` → update خودکار download می‌شود بدون click

## متوسط
3. ```js
   setInterval(() => autoUpdater.checkForUpdates(), 60 * 60 * 1000);
   ```
4. ```js
   tray.setToolTip(`Update: ${updateState.status}`);
   ```

## سخت
5. ```js
autoUpdater.on("update-downloaded", () => {
  dialog.showMessageBox(win, {
    type: "info",
    message: "Update ready",
    detail: "Restart to install?",
    buttons: ["Restart", "Later"],
  }).then(r => { if (r.response === 0) autoUpdater.quitAndInstall(); });
});
   ```
6. ```js
autoUpdater.setFeedURL({
  provider: "generic",
  url: "https://updates.example.com/myapp/",
});
   ```
