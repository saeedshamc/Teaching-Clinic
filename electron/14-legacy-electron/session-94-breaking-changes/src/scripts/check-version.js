// Check Electron version and breaking changes
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const pkgPath = path.join(__dirname, "..", "package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const electronVersion = pkg.devDependencies?.electron || pkg.dependencies?.electron || "not found";

console.log("=== Electron Version Check ===");
console.log(`package.json: ${electronVersion}`);

const electronBin = path.join(__dirname, "..", "node_modules", ".bin", "electron");
if (fs.existsSync(electronBin) || fs.existsSync(path.join(__dirname, "..", "node_modules", "electron"))) {
  try {
    const installed = execSync('node -e "console.log(require(\'electron\'))"', {
      cwd: path.join(__dirname, ".."), encoding: "utf8", timeout: 5000,
    }).trim();
    console.log(`Installed: ${installed}`);
  } catch {
    console.log("Electron installed (version check skipped)");
  }
} else {
  console.log("Electron not installed (run npm install)");
}

// Check for common breaking changes
const mainPath = path.join(__dirname, "..", "src", "main", "index.js");
if (fs.existsSync(mainPath)) {
  const content = fs.readFileSync(mainPath, "utf8");

  const checks = [
    { pattern: /remote\./, msg: "remote module usage detected" },
    { pattern: /nodeIntegration:\s*true/, msg: "nodeIntegration: true detected" },
    { pattern: /contextIsolation:\s*false/, msg: "contextIsolation: false detected" },
    { pattern: /sendSync/, msg: "sendSync usage detected" },
    { pattern: /enableRemoteModule/, msg: "enableRemoteModule detected" },
    { pattern: /ipcMain\.on\(/, msg: "ipcMain.on usage (consider handle)" },
    { pattern: /ipcRenderer\.send\(/, msg: "ipcRenderer.send usage (consider invoke)" },
  ];

  console.log("\n=== Breaking Change Scan ===");
  checks.forEach(check => {
    if (check.pattern.test(content)) {
      console.log(`⚠️  ${check.msg}`);
    }
  });
}

console.log("\n=== Recommendations ===");
console.log("1. Keep Electron updated to latest stable");
console.log("2. Use contextIsolation: true, nodeIntegration: false, sandbox: true");
console.log("3. Use ipcMain.handle/ipcRenderer.invoke for request-response");
console.log("4. Read release notes before upgrading");
console.log("5. Test on all platforms after upgrade");
