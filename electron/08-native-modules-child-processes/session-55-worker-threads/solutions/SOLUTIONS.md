# پاسخ‌ها
## آسان
1. `workerData:{config:{threads:4}}`
2. `postMessage(buffer,[buffer])` برای transfer
## متوسط
3. `Array(N).fill().map(()=>new Worker(...))` + round-robin
4. `new SharedArrayBuffer(size)` + Atomics
## سخت
5. `new Worker("worker.js",{type:"module"})` در renderer
6. `worker.postMessage({type:"shutdown"})` + wait for exit
