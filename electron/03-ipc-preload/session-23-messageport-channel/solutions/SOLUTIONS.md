# پاسخ‌ها
## آسان
1. `ipcRenderer.send("request-port")` در preload بدون نیاز به click
2. `{type:"ping",ts}` → echo با `{type:"pong",ts}`
## متوسط
3. `new MessageChannelMain()` دو جفت port — port2 و port3 به renderer
4. `for(let i=0;i<1000;i++)port.postMessage(i)` + Date.now measurement
## سخت
5. `new Worker()` در renderer + port transfer
6. `if(!messagePort) return ipcRenderer.invoke("fallback",data)`
