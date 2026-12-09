// utilityProcess: parses a log file and returns stats.
// Receives { filePath } via parentPort message.
const { parentPort } = require("electron");
const fs = require("fs");

parentPort.on("message", (event) => {
  const { filePath } = event.data || {};
  try {
    const content = fs.readFileSync(filePath, "utf8");
    const lines = content.split(/\r?\n/).filter(Boolean);

    const stats = { total: lines.length, errors: 0, warnings: 0, info: 0, other: 0 };
    const ips = new Map();
    const ipPattern = /(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})/;

    for (const line of lines) {
      const upper = line.toUpperCase();
      if (upper.includes("ERROR")) stats.errors++;
      else if (upper.includes("WARN")) stats.warnings++;
      else if (upper.includes("INFO")) stats.info++;
      else stats.other++;

      const ip = line.match(ipPattern)?.[1];
      if (ip) ips.set(ip, (ips.get(ip) || 0) + 1);
    }

    const topIps = [...ips.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([ip, count]) => ({ ip, count }));

    parentPort.postMessage({ type: "result", stats, topIps });
  } catch (err) {
    parentPort.postMessage({ type: "error", error: err.message });
  }
});
