# پاسخ‌ها

## آسان
1. فقط `[FuseV1Options.RunAsNode]: false` را در options بگذارید.
2. `spellcheck: false` به object اضافه کنید.

## متوسط
3. ```js
   const fs=require('fs');
   const files=fs.readdirSync('src').filter(f=>f.endsWith('.js'));
   for(const f of files){
     const c=fs.readFileSync('src/'+f,'utf8');
     if(/nodeIntegration\s*:\s*true/.test(c)) throw new Error(f+': nodeIntegration=true');
     if(/contextIsolation\s*:\s*false/.test(c)) throw new Error(f+': contextIsolation=false');
   }
   ```
4. ```js
   win.webContents.on('will-navigate',(e,url)=>{
     if(!url.startsWith('file://')&&!url.startsWith('https://')) e.preventDefault();
   });
   ```

## سخت
5. GitHub Actions: `run: npm run build && node fuse.js && codesign --sign ...`
6. `file://` fetch/XHR می‌شکند؛ اگر لازم است از `protocol.handle('file',...)` یا local server استفاده کنید.
