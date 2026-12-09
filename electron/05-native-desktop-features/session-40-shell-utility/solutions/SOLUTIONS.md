# پاسخ‌ها
## آسان
1. `shell.trashItem(path)` — به recycle bin می‌رود
2. `shell.showItemInFolder(path)`
## متوسط
3. `fs.readdirSync(app.getPath("documents"))` + list UI
4. `shell.openPath(filePath)`
## سخت
5. `app.setAsDefaultProtocolClient("myapp")` + `open-url` event
6. `await shell.readShortcutLink(path)` → {target, args, ...}
