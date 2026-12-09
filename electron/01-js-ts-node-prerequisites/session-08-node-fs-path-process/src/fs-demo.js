// جلسه ۸ — fs module demo
// اجرا: node src/fs-demo.js

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const demoDir = path.join(__dirname, "demo-files");

console.log("=== fs Demo ===\n");

// ایجاد پوشه demo
if (!fs.existsSync(demoDir)) {
  fs.mkdirSync(demoDir, { recursive: true });
  console.log(`Created directory: ${demoDir}`);
}

// نوشتن فایل
const filePath = path.join(demoDir, "test.txt");
fs.writeFileSync(filePath, "Hello from fs demo!\nLine 2\nLine 3");
console.log(`Wrote file: ${filePath}`);

// خواندن فایل
const content = fs.readFileSync(filePath, "utf8");
console.log(`\nContent:\n${content}`);

// اضافه کردن به فایل
fs.appendFileSync(filePath, "Appended line\n");
console.log("Appended line");

// اطلاعات فایل
const stats = fs.statSync(filePath);
console.log(`\nFile stats:`);
console.log(`  Size: ${stats.size} bytes`);
console.log(`  Is file: ${stats.isFile()}`);
console.log(`  Is directory: ${stats.isDirectory()}`);
console.log(`  Modified: ${stats.mtime.toISOString()}`);

// لیست فایل‌ها
const files = fs.readdirSync(demoDir);
console.log(`\nFiles in demo-dir: ${files.join(", ")}`);

// خواندن به صورت Buffer (برای binary)
const buffer = fs.readFileSync(filePath);
console.log(`\nBuffer length: ${buffer.length} bytes`);
console.log(`Buffer as string: ${buffer.toString("utf8").split("\n")[0]}`);

// async version
console.log("\n--- Async fs ---");
fs.promises.readFile(filePath, "utf8").then((data) => {
  console.log(`Async read: ${data.split("\n")[0]}`);
});

// cleanup
setTimeout(() => {
  fs.rmSync(demoDir, { recursive: true, force: true });
  console.log("\nCleaned up demo files");
  console.log("SESSION-08-FS-OK");
}, 500);
