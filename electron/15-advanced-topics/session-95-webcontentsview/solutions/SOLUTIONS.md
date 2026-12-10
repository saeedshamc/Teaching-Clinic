# پاسخ‌ها

## آسان
1. `cd src && npm start` → sidebar navigation کار می‌کند
2. ```js
   // در window resize
   win.on("resize", () => {
     const [w, h] = win.getContentSize();
     sidebarView.setBounds({ x: 0, y: 0, width: 250, height: h });
     mainView.setBounds({ x: 250, y: 0, width: w - 250, height: h });
   });
   ```

## متوسط
3. ```js
   const terminalView = new WebContentsView({ webPreferences: {...} });
   terminalView.webContents.loadFile("terminal.html");
   win.contentView.addChildView(terminalView);
   terminalView.setBounds({ x: 0, y: 500, width: 250, height: 200 });
   ```
4. ```js
   // main.js
   ipcMain.on("update:content", (e, data) => {
     mainView.webContents.send("content:update", data);
   });
   ```

## سخت
5. Drag handle با `setBounds` در mouse events
6. `BrowserView` deprecated → `WebContentsView` + `BaseWindow`
