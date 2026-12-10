# پاسخ‌ها

## آسان
1. `send` = one-way fire-and-forget | `invoke` = request-response
2. `sendSync` → UI freeze تا main پاسخ دهد

## متوسط
3. ```js
   // OLD
   ipcRenderer.send("get-data");
   ipcRenderer.on("data", (e, d) => console.log(d));
   // NEW
   const data = await ipcRenderer.invoke("get-data");
   ```
4. ```js
   // OLD
   ipcMain.on("get-data", (event) => { event.sender.send("data", result); });
   // NEW
   ipcMain.handle("get-data", () => result);
   ```

## سخت
5. `grep -r "returnValue" src/` → حذف و به `return` تبدیل کنید
6. `nodeIntegration: false` → `require is not defined` در renderer
