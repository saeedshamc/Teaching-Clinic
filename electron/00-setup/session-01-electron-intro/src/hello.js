// جلسه ۱ — تست محیط Node.js و Electron
// اجرا: node src/hello.js

console.log("=== Environment Check ===");
console.log(`Node.js version: ${process.version}`);
console.log(`npm version:     ${process.env.npm_version || "run via npm to see"}`);
console.log(`Platform:        ${process.platform} (${process.arch})`);
console.log(`Working dir:     ${process.cwd()}`);
console.log(`PID:             ${process.pid}`);
console.log(`Node exec path:  ${process.execPath}`);

// بررسی نسخه‌های کلیدی
const [major] = process.versions.node.split(".").map(Number);
console.log(`\nNode major version: ${major}`);

if (major >= 20) {
  console.log("✅ Node.js version is compatible with modern Electron");
} else {
  console.log("⚠️  Node.js is old — upgrade to v20+ LTS");
}

// تست ماژول‌های داخلی
const fs = require("fs");
const path = require("path");

console.log(`\nfs module: ${typeof fs.readFileSync}`);
console.log(`path module: ${typeof path.join}`);
console.log(`Can write temp file: ${(() => {
  try {
    const tmp = path.join(require("os").tmpdir(), "electron-test.txt");
    fs.writeFileSync(tmp, "hello");
    fs.unlinkSync(tmp);
    return "yes";
  } catch {
    return "no";
  }
})()}`);

console.log("\nSESSION-01-OK");
