# پاسخ‌ها
## آسان
1. `clipboard.writeImage(nativeImage.createFromPath("img.png"))`
2. `window.clip.formats().then(f=>console.log(f))`
## متوسط
3. آرایه در main + `clip:history` IPC
4. `setTimeout(check,300)` به‌جای setInterval
## سخت
5. `DOMPurify.sanitize(html)` قبل از insert
6. `safeStorage.encryptString` قبل از clipboard.writeText
