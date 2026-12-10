// Migration helper — scans for common legacy patterns
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const SRC_DIR = path.join(__dirname, "..", "src");
// scripts/ is inside src/, so src/ source files are at ../src

function scanDirectory(dir, patterns) {
  const results = [];
  const files = fs.readdirSync(dir, { recursive: true });

  files.forEach(file => {
    if (!file.endsWith(".js")) return;
    const filePath = path.join(dir, file);
    const content = fs.readFileSync(filePath, "utf8");

    patterns.forEach(pattern => {
      if (pattern.regex.test(content)) {
        results.push({
          file: filePath,
          pattern: pattern.name,
          suggestion: pattern.suggestion,
        });
      }
    });
  });

  return results;
}

const LEGACY_PATTERNS = [
  {
    name: "remote module",
    regex: /remote\./,
    suggestion: "Replace with ipcMain.handle + ipcRenderer.invoke",
  },
  {
    name: "nodeIntegration: true",
    regex: /nodeIntegration:\s*true/,
    suggestion: "Set to false, use preload + contextBridge",
  },
  {
    name: "contextIsolation: false",
    regex: /contextIsolation:\s*false/,
    suggestion: "Set to true for security",
  },
  {
    name: "sendSync",
    regex: /sendSync/,
    suggestion: "Replace with invoke/handle (async)",
  },
  {
    name: "ipcMain.on",
    regex: /ipcMain\.on\(/,
    suggestion: "Consider ipcMain.handle for request-response",
  },
  {
    name: "ipcRenderer.send",
    regex: /ipcRenderer\.send\(/,
    suggestion: "Consider ipcRenderer.invoke for request-response",
  },
  {
    name: "enableRemoteModule",
    regex: /enableRemoteModule/,
    suggestion: "Removed in Electron 14, use IPC instead",
  },
];

console.log("=== Migration Scan ===");
console.log(`Scanning: ${SRC_DIR}\n`);

const results = scanDirectory(SRC_DIR, LEGACY_PATTERNS);

if (results.length === 0) {
  console.log("✅ No legacy patterns found!");
} else {
  console.log(`Found ${results.length} potential issues:\n`);
  results.forEach(r => {
    console.log(`📄 ${path.relative(SRC_DIR, r.file)}`);
    console.log(`   Pattern: ${r.pattern}`);
    console.log(`   Fix: ${r.suggestion}\n`);
  });
}

console.log("\n=== Next Steps ===");
console.log("1. Fix each issue manually");
console.log("2. Test thoroughly");
console.log("3. Update Electron version");
console.log("4. Run npm audit");
