# پاسخ‌ها

## آسان
1. `"start:inspect-brk": "electron . --inspect-brk=9229"`
2. ```js
   win.webContents.on('did-fail-load',(_e,code,desc,url)=>{
     console.error(`Failed to load ${url}: ${desc} (${code})`);
   });
   ```

## متوسط
3. ```js
   const logPath = path.join(app.getPath('logs'), 'app.log');
   fs.appendFileSync(logPath, JSON.stringify(entry)+'\n');
   ```
4. `if(level===2) console.log(...)` — level 2 = ERROR

## سخت
5. `--remote-debugging-address=0.0.0.0 --remote-debugging-port=8315` + firewall rules
6. `ipcMain.handle("health:check",()=>({renderer:!win.webContents.isDestroyed(),uptime:process.uptime()}))`
