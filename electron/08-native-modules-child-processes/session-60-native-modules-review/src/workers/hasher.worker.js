// Worker thread: computes SHA-256 checksum of a file without blocking main.
const { parentPort, workerData } = require("worker_threads");
const fs = require("fs");
const crypto = require("crypto");

const { filePath, chunkSize = 1024 * 1024 } = workerData;

(async () => {
  try {
    const stat = await fs.promises.stat(filePath);
    const hash = crypto.createHash("sha256");
    let processed = 0;
    const stream = fs.createReadStream(filePath, { highWaterMark: chunkSize });

    for await (const chunk of stream) {
      hash.update(chunk);
      processed += chunk.length;
      const pct = Math.round((processed / stat.size) * 100);
      parentPort.postMessage({ type: "progress", processed, total: stat.size, pct });
    }

    parentPort.postMessage({
      type: "done",
      hash: hash.digest("hex"),
      size: stat.size,
    });
  } catch (err) {
    parentPort.postMessage({ type: "error", error: err.message });
  }
})();
