# پاسخ‌ها

## آسان
1. `getVersion: () => ipcRenderer.invoke("app:version")` + handler برگردان `app.getVersion()`
2. در `index.html`: `if (typeof require !== 'undefined') alert('INSECURE!')`

## متوسط
3. با `sandbox:false` می‌توانید `const fs = require('fs')` در preload بنویسید؛ برای sandbox:true باید منطق fs را به main منتقل و از invoke استفاده کنید.
4. ```js
   onThemeChanged: (cb) => {
     const l = (_e, t) => { if (['light','dark'].includes(t)) cb(t); };
     ipcRenderer.on("theme:changed", l);
     return () => ipcRenderer.removeListener("theme:changed", l);
   }
   ```

## سخت
5. regex روی preload.js برای `exposeInMainWorld("name", {...})` و لیست کلیدها.
6. `contextBridge.exposeInMainWorld("cap", token)` — token در main map به سطح دسترسی map می‌شود؛ هر IPC call token را می‌فرستد و main سطح را چک می‌کند.
