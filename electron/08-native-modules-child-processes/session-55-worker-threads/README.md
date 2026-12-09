# جلسه ۵۵ — Worker Threads

## اهداف یادگیری
- `worker_threads` در Node.js
- CPU-intensive tasks بدون block کردن main
- `parentPort` برای communication
- `workerData` برای initialization
- transferable objects
- termination و error handling

## پیش‌نیازها
- جلسه ۵۴: child_process

## مدت زمان پیشنهادی
۵۰ دقیقه

## Basics

```js
// worker.js
const { parentPort, workerData } = require("worker_threads");

parentPort.on("message", (msg) => {
  const result = heavyComputation(msg.data);
  parentPort.postMessage({ result });
});

// main.js
const { Worker } = require("worker_threads");
const worker = new Worker("./worker.js", {
  workerData: { config: {...} }
});

worker.on("message", (msg) => console.log("Result:", msg));
worker.postMessage({ data: largeArray });
worker.terminate();
```

## وقتی Worker؟

| استفاده | چرا |
|---|---|
| CPU-intensive | main را block نکند |
| Large data processing | memory isolation |
| Parallel tasks | چند worker همزمان |

## کد جلسه
`src/` — image processor با Worker

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- Worker بدون terminate → memory leak
- postMessage با function → serialization error
- SharedArrayBuffer نیاز به COOP/COEP headers

## جمع‌بندی
- Worker Threads برای CPU tasks
- parentPort برای communication
- terminate برای cleanup
- جلسه بعد: utilityProcess
