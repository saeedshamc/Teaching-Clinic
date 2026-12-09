# پاسخ‌ها
## آسان
1. `if(!file.type.startsWith('image/')) return`
2. `URL.createObjectURL(file)` در drop handler
## متوسط
3. `Promise.all(files.map(upload))` + progress
4. `webContents.startDrag({file:path})`
## سخت
5. `webkitGetAsEntry()` برای folder traversal
6. `nativeImage` + canvas برای thumbnail
