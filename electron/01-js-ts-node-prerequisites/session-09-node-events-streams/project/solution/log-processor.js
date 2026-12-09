// پاسخ پروژه جلسه ۹ — Log Processor

import fs from "fs";
import readline from "readline";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const demoDir = path.join(__dirname, "log-demo");

console.log("=== Log Processor ===\n");

// ساخت فایل log تست
if (!fs.existsSync(demoDir)) {
  fs.mkdirSync(demoDir, { recursive: true });
}

const logFile = path.join(demoDir, "app.log");
const logContent = `2024-01-15 10:00:00 INFO Server started
2024-01-15 10:00:01 DEBUG Connected to database
2024-01-15 10:00:02 INFO User login: admin
2024-01-15 10:00:03 WARN High memory usage
2024-01-15 10:00:04 ERROR Failed to save file
2024-01-15 10:00:05 INFO Request processed
2024-01-15 10:00:06 ERROR Database connection lost
2024-01-15 10:00:07 DEBUG Retrying connection
2024-01-15 10:00:08 INFO Connection restored
2024-01-15 10:00:09 WARN Slow query detected
2024-01-15 10:00:10 ERROR Critical failure
`;

fs.writeFileSync(logFile, logContent);
console.log(`Created log file: ${logFile}`);

const logPattern = /^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}) (\w+) (.+)$/;

async function processLog(filePath) {
  const fileStream = fs.createReadStream(filePath, { encoding: "utf8" });
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });

  const stats = { INFO: 0, DEBUG: 0, WARN: 0, ERROR: 0 };
  const errors = [];
  const warnings = [];
  const entries = [];

  for await (const line of rl) {
    const match = line.match(logPattern);
    if (!match) continue;

    const [, timestamp, level, message] = match;
    const entry = { timestamp, level, message };

    entries.push(entry);
    stats[level] = (stats[level] || 0) + 1;

    if (level === "ERROR") {
      errors.push(entry);
    } else if (level === "WARN") {
      warnings.push(entry);
    }
  }

  return { stats, errors, warnings, entries };
}

function generateReport(result) {
  const { stats, errors, warnings, entries } = result;

  console.log("\n--- Log Statistics ---");
  Object.entries(stats).forEach(([level, count]) => {
    console.log(`  ${level}: ${count}`);
  });
  console.log(`  Total: ${entries.length}`);

  console.log("\n--- Errors ---");
  errors.forEach((e) => {
    console.log(`  ${e.timestamp} [${e.level}] ${e.message}`);
  });

  console.log("\n--- Warnings ---");
  warnings.forEach((w) => {
    console.log(`  ${w.timestamp} [${w.level}] ${w.message}`);
  });

  // خروجی JSON
  const reportFile = path.join(demoDir, "report.json");
  fs.writeFileSync(
    reportFile,
    JSON.stringify(
      {
        summary: stats,
        errors,
        warnings,
        total: entries.length,
      },
      null,
      2
    )
  );
  console.log(`\nReport saved: ${reportFile}`);
}

async function main() {
  const result = await processLog(logFile);
  generateReport(result);

  setTimeout(() => {
    fs.rmSync(demoDir, { recursive: true, force: true });
    console.log("\nCleaned up");
    console.log("PROJECT-COMPLETE");
  }, 500);
}

main();
