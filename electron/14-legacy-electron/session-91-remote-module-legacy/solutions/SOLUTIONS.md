# پاسخ‌ها

## آسان
1. Legacy: `nodeIntegration: true` + `enableRemoteModule: true`
   Modern: `contextIsolation: true` + `sandbox: true`
2. Legacy: remote به main دسترسی مستقیم دارد — UNSAFE

## متوسط
3. ```js
   // main.js
   ipcMain.handle("shell:open", (_, url) => shell.openExternal(url));
   // preload.js
   openExternal: (url) => ipcRenderer.invoke("shell:open", url),
   // renderer.js
   await window.api.openExternal("https://example.com");
   ```
4. ```js
   contextBridge.exposeInMainWorld("myAPI", {
     doSomething: (data) => ipcRenderer.invoke("my:do-something", data),
   });
   ```

## سخت
5. ```js
   // grep for remote usage
   const files = glob.sync("**/*.js");
   files.forEach(f => {
     const content = fs.readFileSync(f, "utf8");
     if (content.includes("remote.")) console.log(`Found remote in ${f}`);
   });
   ```
6. `nodeIntegration: false` → `require is not defined` در renderer
