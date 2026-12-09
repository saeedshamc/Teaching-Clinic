// پاسخ پروژه جلسه ۱ — Environment Checker
const os = require("os");
const fs = require("fs");
const path = require("path");

let errors = 0;

function check(name, fn) {
  try {
    const result = fn();
    console.log(`✅ ${name}: ${result}`);
    return true;
  } catch (e) {
    console.log(`❌ ${name}: ${e.message}`);
    errors++;
    return false;
  }
}

console.log("=== Environment Checker ===\n");

// ۱. نسخه Node
check("Node.js version", () => {
  const major = parseInt(process.versions.node.split(".")[0], 10);
  if (major < 20) throw new Error(`v${process.versions.node} is too old (need >= 20)`);
  return process.versions.node;
});

// ۲. پلتفرم
check("Platform", () => `${process.platform}/${process.arch}`);

// ۳. فایل‌سیستم
check("Filesystem write", () => {
  const tmp = path.join(os.tmpdir(), "env-check.txt");
  fs.writeFileSync(tmp, "test");
  const content = fs.readFileSync(tmp, "utf8");
  fs.unlinkSync(tmp);
  if (content !== "test") throw new Error("read/write mismatch");
  return "read/write OK";
});

// ۴. حافظه
check("Memory", () => {
  const total = (os.totalmem() / 1024 / 1024 / 1024).toFixed(1);
  const free = (os.freemem() / 1024 / 1024 / 1024).toFixed(1);
  return `${total}GB total, ${free}GB free`;
});

// ۵. CPU
check("CPU", () => `${os.cpus().length} cores (${os.cpus()[0].model.trim()})`);

console.log(`\n${errors === 0 ? "✅ All checks passed" : `❌ ${errors} check(s) failed`}`);
process.exit(errors === 0 ? 0 : 1);
