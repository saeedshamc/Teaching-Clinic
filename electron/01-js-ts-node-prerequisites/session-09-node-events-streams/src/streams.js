// جلسه ۹ — Streams deep dive
// اجرا: node src/streams.js

import { Readable, Writable, Transform } from "stream";
import { pipeline } from "stream/promises";

console.log("=== Streams Deep Dive ===\n");

// ─── Readable Stream سفارشی ───
function createNumberStream(max) {
  let current = 1;
  return new Readable({
    read() {
      if (current > max) {
        this.push(null); // پایان stream
      } else {
        this.push(String(current++));
      }
    },
  });
}

// ─── Writable Stream سفارشی ───
function createLogger() {
  const logs = [];
  return new Writable({
    write(chunk, encoding, callback) {
      logs.push(chunk.toString().trim());
      console.log(`  Logged: ${chunk.toString().trim()}`);
      callback();
    },
  });
}

// ─── Transform Stream سفارشی ───
function createUpperCase() {
  return new Transform({
    transform(chunk, encoding, callback) {
      callback(null, chunk.toString().toUpperCase());
    },
  });
}

// ─── Transform: CSV → JSON ───
function createCsvToJson() {
  let headers = null;
  let buffer = "";

  return new Transform({
    transform(chunk, encoding, callback) {
      buffer += chunk.toString();
      const lines = buffer.split("\n");
      buffer = lines.pop(); // آخرین خط ممکن است ناقص باشد

      for (const line of lines) {
        if (!line.trim()) continue;

        const values = line.split(",");
        if (!headers) {
          headers = values;
          continue;
        }

        const obj = {};
        headers.forEach((h, i) => {
          obj[h.trim()] = values[i]?.trim();
        });
        this.push(JSON.stringify(obj) + "\n");
      }
      callback();
    },

    flush(callback) {
      if (buffer.trim()) {
        const values = buffer.split(",");
        if (headers) {
          const obj = {};
          headers.forEach((h, i) => {
            obj[h.trim()] = values[i]?.trim();
          });
          this.push(JSON.stringify(obj) + "\n");
        }
      }
      callback();
    },
  });
}

// ─── Demo 1: Number stream → Upper case → Logger ───
console.log("--- Demo 1: Number → Upper → Logger ---");
const numberStream = createNumberStream(5);
const upperStream = createUpperCase();
const logger = createLogger();

await pipeline(numberStream, upperStream, logger);

// ─── Demo 2: CSV → JSON Transform ───
console.log("\n--- Demo 2: CSV → JSON ---");
const csvData = `name,age,city
Ali,30,Tehran
Sara,25,Isfahan
Reza,35,Shiraz
`;

const csvStream = Readable.from([csvData]);
const jsonStream = createCsvToJson();

const jsonLines = [];
const jsonCollector = new Writable({
  write(chunk, encoding, callback) {
    jsonLines.push(chunk.toString().trim());
    callback();
  },
});

await pipeline(csvStream, jsonStream, jsonCollector);

console.log("JSON output:");
jsonLines.forEach((line) => console.log(`  ${line}`));

// ─── Demo 3: File copy with progress ───
console.log("\n--- Demo 3: File copy with progress ---");
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcFile = path.join(__dirname, "demo-copy.txt");
const destFile = path.join(__dirname, "demo-copy-dest.txt");

// ساخت فایل تست
fs.writeFileSync(srcFile, "Line 1\nLine 2\nLine 3\nLine 4\nLine 5\n");

const srcStats = fs.statSync(srcFile);
let bytesRead = 0;

const progressTransform = new Transform({
  transform(chunk, encoding, callback) {
    bytesRead += chunk.length;
    const percent = ((bytesRead / srcStats.size) * 100).toFixed(0);
    process.stdout.write(`\rProgress: ${percent}%`);
    callback(null, chunk);
  },
});

await pipeline(
  fs.createReadStream(srcFile),
  progressTransform,
  fs.createWriteStream(destFile)
);

console.log("\nCopy complete!");
console.log(`Source: ${srcStats.size} bytes`);
console.log(`Dest: ${fs.statSync(destFile).size} bytes`);

// cleanup
fs.unlinkSync(srcFile);
fs.unlinkSync(destFile);

console.log("\nSESSION-09-STREAMS-OK");
