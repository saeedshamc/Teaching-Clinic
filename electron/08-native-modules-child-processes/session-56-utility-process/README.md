# جلسه ۵۶ — utilityProcess

## اهداف یادگیری
- `utilityProcess.fork` در Electron
- تفاوت با child_process و Worker
- `parentPort` برای communication
- env vars و service name
- kill و lifecycle
- وقتی utilityProcess بهتر است

## پیش‌نیازها
- جلسه ۵۵: Worker Threads

## مدت زمان پیشنهادی
۴۵ دقیقه

## utilityProcess چیست؟

پروسهٔ Node.js جداگانه که توسط Electron مدیریت می‌شود — برای کارهای سنگین که نباید main را block کنند.

## Basics

```js
const { utilityProcess } = require("electron");

const child = utilityProcess.fork(path.join(__dirname, "utility.js"), [], {
  env: { ELECTRON_RUN_AS_NODE: "1" },
  serviceName: "my-service",
});

child.on("message", (msg) => console.log("From utility:", msg));
child.postMessage({ type: "task", data });
child.kill();
```

## utility.js

```js
const { parentPort } = require("worker_threads");

parentPort.on("message", (msg) => {
  // heavy work
  parentPort.postMessage({ result });
});
```

## utilityProcess vs Worker vs child_process

| | utilityProcess | Worker | child_process |
|---|---|---|---|
| environment | Node.js | Node.js | OS process |
| IPC | parentPort | parentPort | stdio |
| Electron-aware | بله | بله | خیر |
| sandbox | محدود | محدود | کامل |

## کد جلسه
`src/` — image processor با utilityProcess

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- utilityProcess بدون ELECTRON_RUN_AS_NODE → ممکن است Electron را fork کند
- فراموش کردن kill در quit
- IPC serialization limits

## جمع‌بندی
- utilityProcess برای Node tasks
- ELECTRON_RUN_AS_NODE برای pure Node
- parentPort برای communication
- جلسه بعد: Native Addons
