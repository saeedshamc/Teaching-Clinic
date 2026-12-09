// جلسه ۸ — Streams demo
// اجرا: node src/stream-demo.js

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const demoDir = path.join(__dirname, "stream-demo");

console.log("=== Stream Demo ===\n");

// ایجاد فایل تست بزرگ (۵ مگابایت)
const largeFile = path.join(demoDir, "large.txt");
const smallFile = path.join(demoDir, "small.txt");

if (!fs.existsSync(demoDir)) {
  fs.mkdirSync(demoDir, { recursive: true });
}

// ساخت فایل کوچک
fs.writeFileSync(smallFile, "Hello Stream World!\n".repeat(100));
console.log(`Created small file: ${smallFile}`);

// ساخت فایل بزرگ با stream
console.log("Creating large file (5MB)...");
const writeStream = fs.createWriteStream(largeFile);

let bytesWritten = 0;
const chunk = "This is a line of text for the stream demo.\n";

function writeChunk() {
  if (bytesWritten >= 5 * 1024 * 1024) {
    writeStream.end();
    console.log(`Large file created: ${bytesWritten} bytes`);
    demoReadStream();
    return;
  }

  const canContinue = writeStream.write(chunk);
  bytesWritten += chunk.length;

  if (!canContinue) {
    writeStream.once("drain", writeChunk);
  } else {
    setImmediate(writeChunk);
  }
}

writeChunk();

// خواندن با stream
function demoReadStream() {
  console.log("\n--- Reading with stream ---");
  const readStream = fs.createReadStream(largeFile, { encoding: "utf8" });

  let bytesRead = 0;
  let chunks = 0;

  readStream.on("data", (data) => {
    bytesRead += data.length;
    chunks++;
    if (chunks % 100 === 0) {
      console.log(`  Read ${chunks} chunks, ${bytesRead} bytes`);
    }
  });

  readStream.on("end", () => {
    console.log(`  Total: ${chunks} chunks, ${bytesRead} bytes`);
    demoPipe();
  });

  readStream.on("error", (err) => {
    console.error("Read error:", err);
  });
}

// Pipe — کپی فایل
function demoPipe() {
  console.log("\n--- Pipe (copy file) ---");
  const destFile = path.join(demoDir, "copied.txt");

  const readStream = fs.createReadStream(largeFile);
  const writeStream = fs.createWriteStream(destFile);

  readStream.pipe(writeStream);

  writeStream.on("finish", () => {
    console.log(`File copied to: ${destFile}`);

    // مقایسه حجم
    const srcStats = fs.statSync(largeFile);
    const destStats = fs.statSync(destFile);
    console.log(`Source size: ${srcStats.size}, Dest size: ${destStats.size}`);

    // cleanup
    setTimeout(() => {
      fs.rmSync(demoDir, { recursive: true, force: true });
      console.log("\nCleaned up");
      console.log("SESSION-08-STREAM-OK");
    }, 500);
  });
}
