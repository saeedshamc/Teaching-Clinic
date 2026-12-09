// جلسه ۱۴ — Utility Process
// این فایل در Node.js environment جداگانه اجرا می‌شود
const { parentPort } = require("worker_threads");

console.log(`Utility Process started — PID: ${process.pid}, Type: ${process.type}`);

// پردازش سنگین شبیه‌سازی
function heavyComputation(data) {
  console.log(`Processing ${data.length} items...`);

  // شبیه‌سازی کار سنگین
  let result = 0;
  for (let i = 0; i < data.length; i++) {
    result += Math.sqrt(data[i] * data[i] + i);
  }

  return { result, processed: data.length };
}

parentPort.on("message", (event) => {
  const { data } = event;

  if (data === "ping") {
    parentPort.postMessage({ type: "pong", pid: process.pid });
    return;
  }

  if (data && data.action === "compute") {
    const result = heavyComputation(data.items);
    parentPort.postMessage({ type: "result", ...result });
    return;
  }

  if (data && data.action === "sleep") {
    setTimeout(() => {
      parentPort.postMessage({ type: "slept", ms: data.ms });
    }, data.ms);
    return;
  }

  parentPort.postMessage({ type: "unknown", message: "Unknown command" });
});

console.log("Utility Process ready");
