# پاسخ‌ها
## آسان
1. `ipcMain.handle("calc:modulo",(e,a,b)=>{validateNums(a,b);return a%b})`
2. آرایه در main + push هر نتیجه
## متوسط
3. `Promise.race([invoke,timeoutPromise])`
4. `ipcMain.handle("calc:batch",(e,ops)=>ops.map(([op,a,b])=>calculate(op,a,b)))`
## سخت
5. AbortController + signal در preload
6. token bucket در main
