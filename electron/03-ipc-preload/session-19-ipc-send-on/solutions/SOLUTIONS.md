# پاسخ‌ها
## آسان
1. `ipcMain.on("ping",e=>e.sender.send("pong"))`
2. `setInterval(...,5000)`
## متوسط
3. `event.sender.id` در handler
4. `onBroadcast: cb=>{const l=(e,d)=>cb(d);ipcRenderer.on("chat-broadcast",l);return()=>ipcRenderer.removeListener("chat-broadcast",l)}`
## سخت
5. آرایه در main + `get-logs` برای بازیابی
6. `let last=0; if(Date.now()-last<100) return; last=Date.now()`
