# پاسخ‌ها
## آسان
1. `version: () => ipcRenderer.invoke("app:version")` + handler در main
2. `Object.keys(window.api)` در console
## متوسط
3. `onX: (cb)=>{const l=(e,d)=>cb(d);ipcRenderer.on("x",l);return()=>ipcRenderer.removeListener("x",l)}`
4. `require("fs")` در preload با sandbox:true → Error: module not found
## سخت
5. دو بار `exposeInMainWorld` با keyهای متفاوت
6. `greet: (name)=>{if(typeof name!=="string")throw new Error("invalid");return ipcRenderer.invoke(...)}`
