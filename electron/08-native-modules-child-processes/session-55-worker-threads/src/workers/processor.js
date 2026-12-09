const { parentPort, workerData } = require("worker_threads");

console.log(`[worker ${process.pid}] Started`);

function heavyComputation(data) {
  // شبیه‌سازی پردازش سنگین
  let result = 0;
  for (let i = 0; i < data.length; i++) {
    result += Math.sqrt(data[i] * data[i] + Math.sin(i));
  }
  return result;
}

parentPort.on("message", (msg) => {
  if (msg.type === "compute") {
    const start = Date.now();
    const result = heavyComputation(msg.data);
    parentPort.postMessage({
      type: "result",
      result,
      duration: Date.now() - start,
      workerId: workerData?.id || "unknown",
    });
  } else if (msg.type === "ping") {
    parentPort.postMessage({ type: "pong", workerId: workerData?.id });
  }
});
