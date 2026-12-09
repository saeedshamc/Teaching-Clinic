# پاسخ‌ها

## آسان
1. regex برای `new BrowserWindow({` و extract `webPreferences` block.
2. `/loadURL\s*\(\s*['"]http:\/\//` — قبلاً داشتیم؛ برای `http://` در هر context اضافه کنید.

## متوسط
3. ESLint plugin: `rules/no-insecure-webpreferences.js` با `context.report`.
4. GitHub Actions: `- run: node audit.js` — exit 1 خودکار fail می‌کند.

## سخت
5. ```js
   const inputs=[null,undefined,{},[],"",0,-1,NaN,Infinity,{__proto__:{}},{toString(){}}];
   for(const ch of channels) for(const inp of inputs){
     try{await ipcRenderer.invoke(ch,inp)}catch{}
   }
   ```
6. `score = max(0, 100 - critical*25 - high*10 - medium*5 - low*1)`
