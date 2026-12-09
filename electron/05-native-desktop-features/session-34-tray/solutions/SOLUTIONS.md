# پاسخ‌ها
## آسان
1. `nativeImage.createFromPath("assets/icon.png")`
2. `tray.setToolTip(isOnline ? "Online" : "Offline")`
## متوسط
3. `nativeImage` را با canvas بکشید و badge اضافه کنید
4. `tray.setContextMenu(buildMenu(state))` وقتی state عوض می‌شود
## سخت
5. `win.on("minimize")` و `win.on("hide")` → tray update
6. `win.flashFrame(true)` در Windows
