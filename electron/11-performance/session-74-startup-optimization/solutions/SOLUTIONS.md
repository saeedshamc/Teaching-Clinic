# پاسخ‌ها

## آسان
1. `did-finish-load` = HTML parsed؛ `ready-to-show` = first paint — معمولاً ۱-۳ms فرق دارد.
2. ```js
   const splash = new BrowserWindow({width:300,height:150,frame:false,alwaysOnTop:true});
   splash.loadFile('splash.html');
   // بعداً: splash.close(); win.show();
   ```

## متوسط
3. ```js
   if(process.env.HIGH_MEM) app.commandLine.appendSwitch('js-flags','--max-old-space-size=4096');
   ```
4. `session.defaultSession.clearCache().then(()=>mark('cache cleared'))`

## سخت
5. `session.defaultSession.protocol` + `v8Cache` — یا `electron-vite` build با esbuild cache.
6. `app.setAppLogsPath(path.join(app.getPath('userData'),'logs'))`
