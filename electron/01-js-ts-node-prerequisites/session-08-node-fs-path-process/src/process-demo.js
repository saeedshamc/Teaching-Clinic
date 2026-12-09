// جلسه ۸ — process object demo
// اجرا: node src/process-demo.js

console.log("=== process Demo ===\n");

// اطلاعات پایه
console.log(`PID: ${process.pid}`);
console.log(`Node version: ${process.version}`);
console.log(`V8 version: ${process.versions.v8}`);
console.log(`Platform: ${process.platform}`);
console.log(`Architecture: ${process.arch}`);
console.log(`Working directory: ${process.cwd()}`);

// argv — آرگومان‌های خط فرمان
console.log(`\nprocess.argv:`);
process.argv.forEach((arg, i) => {
  console.log(`  [${i}]: ${arg}`);
});

// environment variables
console.log(`\nEnvironment variables:`);
const envKeys = ["PATH", "HOME", "USER", "NODE_ENV", "npm_config_prefix"];
envKeys.forEach((key) => {
  if (process.env[key]) {
    console.log(`  ${key}: ${process.env[key].substring(0, 50)}${process.env[key].length > 50 ? "..." : ""}`);
  }
});

// memory usage
const mem = process.memoryUsage();
console.log(`\nMemory usage:`);
console.log(`  RSS: ${(mem.rss / 1024 / 1024).toFixed(2)} MB`);
console.log(`  Heap total: ${(mem.heapTotal / 1024 / 1024).toFixed(2)} MB`);
console.log(`  Heap used: ${(mem.heapUsed / 1024 / 1024).toFixed(2)} MB`);

// uptime
console.log(`\nUptime: ${process.uptime().toFixed(2)} seconds`);

// exit code
console.log(`\nSetting exit code to 0`);
process.exitCode = 0;

// signal handlers
process.on("SIGINT", () => {
  console.log("\nReceived SIGINT — cleaning up...");
  // cleanup code here
  process.exit(0);
});

// uncaught exception
process.on("uncaughtException", (err) => {
  console.error("Uncaught exception:", err);
  process.exit(1);
});

// unhandled rejection
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled rejection:", reason);
});

console.log("\nSESSION-08-PROCESS-OK");
