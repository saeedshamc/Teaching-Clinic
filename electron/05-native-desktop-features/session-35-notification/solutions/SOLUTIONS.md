# پاسخ‌ها
## آسان
1. `icon: nativeImage.createFromPath("assets/icon.png")`
2. `silent: true` در options
## متوسط
3. `actions: [{type:"button",text:"View"}]` + `notif.on("action",...)`
4. `app.dock?.setBadge("3")` در macOS
## سخت
5. آرایهٔ notifications در main + list IPC
6. `EventEmitter` برای notification events
