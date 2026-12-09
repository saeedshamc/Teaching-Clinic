const { parentPort, workerData } = require("worker_threads");
const path = require("path");

console.log(`[utility ${process.pid}] Started, service: ${workerData?.serviceName}`);

// شبیه‌سازی image processing
function processImage(imageData) {
  // در real app: sharp, jimp, etc.
  const pixels = imageData.length;
  let checksum = 0;
  for (let i = 0; i < pixels; i++) {
    checksum += imageData[i] * (i % 256);
  }
  return { pixels, checksum, processed: true };
}

parentPort.on("message", (msg) => {
  if (msg.type === "process") {
    const start = Date.now();
    const result = processImage(msg.data);
    parentPort.postMessage({
      type: "result",
      ...result,
      duration: Date.now() - start,
    });
  } else if (msg.type === "ping") {
    parentPort.postMessage({ type: "pong", pid: process.pid });
  }
});
